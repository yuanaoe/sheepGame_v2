"""扫描 WeChatAppEx.exe 进程内存, 找羊了个羊的真 map_seed.

策略:
  1) 枚举所有 WeChatAppEx.exe 进程
  2) 遍历所有可读内存页, 搜关键字符串 (UTF-8/UTF-16)
  3) 命中点附近 hexdump / 查找 int32 pattern

关键字 (按命中概率):
  - "map_seed_2"     — 服务端 token 字段, 一定在 JS 堆
  - "AZZKqx7bxNV" 风格 — 当次 session 的 token (要用户提供, 或从 map_info_ex 响应抓)
  - "mapSeed"        — protobuf/js 字段
  - "serverMapPlayInfo" — 游戏状态对象字段

用法:
  python mem_scan_seed.py                    # 扫所有关键字 + 给出 hit 上下文
  python mem_scan_seed.py --token AZZKqx7bxNV # 指定 session token 做窄搜
  python mem_scan_seed.py --pid 49740        # 只扫某个进程
"""
from __future__ import annotations

import argparse
import ctypes
import re
import struct
import sys
import time
from ctypes import wintypes
from pathlib import Path

import pymem
from pymem import Pymem


# ── mem page constants ────────────────────────────────────────────────
PAGE_NOACCESS = 0x01
PAGE_READONLY = 0x02
PAGE_READWRITE = 0x04
PAGE_WRITECOPY = 0x08
PAGE_EXECUTE = 0x10
PAGE_EXECUTE_READ = 0x20
PAGE_EXECUTE_READWRITE = 0x40
PAGE_EXECUTE_WRITECOPY = 0x80
PAGE_GUARD = 0x100
MEM_COMMIT = 0x1000
READABLE = (PAGE_READONLY | PAGE_READWRITE | PAGE_WRITECOPY |
            PAGE_EXECUTE_READ | PAGE_EXECUTE_READWRITE | PAGE_EXECUTE_WRITECOPY)


class MEMORY_BASIC_INFORMATION64(ctypes.Structure):
    _fields_ = [
        ("BaseAddress", ctypes.c_ulonglong),
        ("AllocationBase", ctypes.c_ulonglong),
        ("AllocationProtect", wintypes.DWORD),
        ("__alignment1", wintypes.DWORD),
        ("RegionSize", ctypes.c_ulonglong),
        ("State", wintypes.DWORD),
        ("Protect", wintypes.DWORD),
        ("Type", wintypes.DWORD),
        ("__alignment2", wintypes.DWORD),
    ]


def iter_regions(handle: int):
    """Yield (base, size, protect) for every committed, readable region."""
    kernel32 = ctypes.WinDLL('kernel32', use_last_error=True)
    mbi = MEMORY_BASIC_INFORMATION64()
    addr = 0
    while True:
        ret = kernel32.VirtualQueryEx(
            handle, ctypes.c_void_p(addr),
            ctypes.byref(mbi), ctypes.sizeof(mbi))
        if ret == 0:
            break
        if (mbi.State == MEM_COMMIT
            and (mbi.Protect & READABLE)
            and not (mbi.Protect & PAGE_GUARD)):
            yield mbi.BaseAddress, mbi.RegionSize, mbi.Protect
        addr = mbi.BaseAddress + mbi.RegionSize
        if mbi.RegionSize == 0:
            break


def safe_read(pm: Pymem, addr: int, size: int) -> bytes:
    try:
        return pm.read_bytes(addr, size)
    except Exception:
        return b""


# ── text decoding near hits ───────────────────────────────────────────

def hexdump(b: bytes, offset_hex: bool = False) -> str:
    lines = []
    for i in range(0, len(b), 16):
        chunk = b[i:i+16]
        hx = " ".join(f"{x:02x}" for x in chunk)
        ascii_ = "".join(chr(x) if 32 <= x < 127 else "." for x in chunk)
        lines.append(f"  {i:04x}  {hx:<48}  {ascii_}")
    return "\n".join(lines)


def find_int32_quads(region: bytes, near_offset: int, span: int = 512) -> list:
    """Look for plausible XorShift state (4 int32 non-zero values in a row),
    within ±span bytes of near_offset."""
    lo = max(0, near_offset - span)
    hi = min(len(region) - 16, near_offset + span)
    hits = []
    for i in range(lo, hi, 4):
        vals = struct.unpack("<iiii", region[i:i+16])
        # XorShift seed usually: 4 non-zero ints, no pattern, not tiny
        nz = sum(1 for v in vals if v != 0)
        mag = sum(1 for v in vals if abs(v) > 1000)
        if nz == 4 and mag >= 3:
            hits.append((i - near_offset, vals))
    return hits


def scan_process(pid: int, keywords_utf8: list, keywords_utf16: list,
                 context: int = 256) -> list:
    """Scan one process, return list of hits."""
    print(f"\n[scan] pid={pid}")
    try:
        pm = Pymem()
        pm.open_process_from_id(pid)
    except Exception as e:
        print(f"  FAIL open: {e}")
        return []

    hits = []
    total_bytes = 0
    regions_scanned = 0
    regions_skipped = 0

    for base, size, prot in iter_regions(pm.process_handle):
        # limit huge regions (>256MB) — sample them instead
        if size > 256 * 1024 * 1024:
            regions_skipped += 1
            continue
        buf = safe_read(pm, base, size)
        if not buf:
            continue
        total_bytes += len(buf)
        regions_scanned += 1

        # Search for each keyword
        for kw_bytes, enc in keywords_utf8 + keywords_utf16:
            idx = 0
            while True:
                p = buf.find(kw_bytes, idx)
                if p < 0:
                    break
                lo = max(0, p - context)
                hi = min(len(buf), p + context)
                hits.append({
                    "pid": pid,
                    "kw": kw_bytes.decode(errors="replace"),
                    "enc": enc,
                    "region_base": base,
                    "offset_in_region": p,
                    "abs_addr": base + p,
                    "context": buf[lo:hi],
                    "hit_offset_in_context": p - lo,
                })
                idx = p + len(kw_bytes)

    print(f"  regions_scanned={regions_scanned}  skipped={regions_skipped}  "
          f"total_bytes={total_bytes/1024/1024:.1f}MB  hits={len(hits)}")

    try:
        pm.close_process()
    except Exception:
        pass

    return hits


def find_wechat_appex_pids() -> list:
    import subprocess
    out = subprocess.check_output(
        ["tasklist", "/FI", "IMAGENAME eq WeChatAppEx.exe", "/FO", "CSV",
         "/NH"], text=True)
    pids = []
    for line in out.splitlines():
        parts = [p.strip('"') for p in line.split(',')]
        if len(parts) >= 2 and parts[0].lower() == "wechatappex.exe":
            pids.append(int(parts[1]))
    return pids


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pid", type=int, default=None, help="扫描指定 pid")
    ap.add_argument("--token", type=str, default=None,
                    help="当次 session 的 map_seed_2 token (来自 map_info_ex 响应)")
    ap.add_argument("--md5", type=str, default=None,
                    help="当次 session 的 map md5 (某一个 hash)")
    ap.add_argument("--out", type=str, default="mem_hits")
    ap.add_argument("--no-quad-search", action="store_true",
                    help="关闭 int32 quad 近邻搜索")
    args = ap.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(exist_ok=True)

    keywords_utf8 = [
        (b"getLatestUserKey", "utf8"),
        (b"encryptKey", "utf8"),
        (b"expireTime", "utf8"),
        (b"getUserCryptoManager", "utf8"),
        (b"encryptKeyVersion", "utf8"),
        (b"encryptPacketOFB", "utf8"),
    ]
    keywords_utf16 = []
    if args.token:
        keywords_utf8.append((args.token.encode(), "utf8"))
        keywords_utf16.append((args.token.encode("utf-16-le"), "utf16"))
    if args.md5:
        keywords_utf8.append((args.md5.encode(), "utf8"))
        keywords_utf16.append((args.md5.encode("utf-16-le"), "utf16"))

    pids = [args.pid] if args.pid else find_wechat_appex_pids()
    print(f"pids to scan: {pids}")

    all_hits = []
    for pid in pids:
        all_hits.extend(scan_process(pid, keywords_utf8, keywords_utf16))

    print(f"\n=== {len(all_hits)} hits total ===\n")

    # Report top-level groupings
    from collections import Counter
    c = Counter((h["kw"], h["enc"]) for h in all_hits)
    for (k, e), n in c.most_common():
        print(f"  {n:6d}  {e}  {k!r}")

    # Dump each hit's hexdump + nearby int32 quads
    ts = int(time.time())
    report_path = out_dir / f"scan_{ts}.txt"
    with report_path.open("w", encoding="utf-8") as f:
        for i, h in enumerate(all_hits):
            f.write(f"=== hit {i}  pid={h['pid']}  kw={h['kw']!r} "
                    f"enc={h['enc']}  addr=0x{h['abs_addr']:x} ===\n")
            f.write(hexdump(h['context']) + "\n")
            if not args.no_quad_search:
                quads = find_int32_quads(h['context'], h['hit_offset_in_context'])
                if quads:
                    f.write("  int32 quads (offset_from_hit, vals):\n")
                    for off, vals in quads[:10]:
                        f.write(f"    {off:+5d}  {vals}\n")
            f.write("\n")

    print(f"\nreport written: {report_path}")


if __name__ == "__main__":
    main()
