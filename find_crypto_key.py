"""找羊了个羊的 AES key/iv (来自 wx.getUserCryptoManager.getLatestUserKey).

JS 源码里:
  s = {version, encryptKey: utf8.toBytes(e.encryptKey), iv: utf8.toBytes(e.iv), expireTime}

其中 encryptKey 是 32 字符 hex 串 (→ Uint8Array(32)), iv 是 16 字符 hex 串 (→ Uint8Array(16)).
内存里会出现:
  - 32B 连续 hex 字符 (0-9a-f)
  - 邻近 16B 连续 hex 字符

策略:
  1) 扫所有 WeChatAppEx 进程
  2) 找所有长度恰好 32 的 hex-only 字符串 (对齐 8B 边界)
  3) 找所有长度恰好 16 的 hex-only 字符串
  4) 交叉验证: (32-hex key, 16-hex iv) 是否邻近 (<=512B) 并且附近有 expireTime/version 字段
"""
from __future__ import annotations

import argparse
import re
import struct
import subprocess
import sys
from pathlib import Path

import pymem
from pymem import Pymem

# Reuse scan_process's region iteration
sys.path.insert(0, str(Path(__file__).parent))
from mem_scan_seed import iter_regions, safe_read, find_wechat_appex_pids

# Printable ASCII keys/IVs; 32 bytes + 16 bytes for AES-256 CBC/OFB
# Allow common base64/base64url/hex/alphanum but not space/control
# Non-hex boundary: any byte outside 0x21-0x7E
PRINTABLE = rb'[!-~]'  # 0x21-0x7E
KEY_RE_32 = re.compile(rb'(?:^|[^!-~])([!-~]{32})(?:$|[^!-~])')
KEY_RE_24 = re.compile(rb'(?:^|[^!-~])([!-~]{24})(?:$|[^!-~])')
KEY_RE_16 = re.compile(rb'(?:^|[^!-~])([!-~]{16})(?:$|[^!-~])')
HEX32_EXACT = KEY_RE_32  # legacy name
HEX16_EXACT = KEY_RE_16


def scan_pid(pid: int) -> list:
    try:
        pm = Pymem()
        pm.open_process_from_id(pid)
    except Exception as e:
        print(f"[{pid}] FAIL open: {e}")
        return []

    hex32 = []  # [(abs_addr, content)]
    hex16 = []
    total = 0
    n_regions = 0
    for base, size, prot in iter_regions(pm.process_handle):
        if size > 256 * 1024 * 1024:
            continue
        buf = safe_read(pm, base, size)
        if not buf:
            continue
        total += len(buf)
        n_regions += 1

        # find all exact 32-hex spans
        for m in HEX32_EXACT.finditer(buf):
            s = m.group(1)
            hex32.append((base + m.start(1), s))
        for m in HEX16_EXACT.finditer(buf):
            s = m.group(1)
            hex16.append((base + m.start(1), s))

    try: pm.close_process()
    except: pass

    print(f"[{pid}] scanned {n_regions} regions ({total/1024/1024:.0f}MB), "
          f"hex32={len(hex32)}, hex16={len(hex16)}")

    return hex32, hex16


def find_pairs(hex32_list, hex16_list, max_dist=1024):
    """For each 32-hex, find 16-hex within max_dist bytes."""
    # Index 16-hex by address
    h16 = sorted(hex16_list)
    pairs = []
    for addr32, s32 in hex32_list:
        for addr16, s16 in h16:
            if abs(addr16 - addr32) <= max_dist:
                pairs.append((addr32, s32, addr16, s16, addr16 - addr32))
    return pairs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pid", type=int, default=None)
    ap.add_argument("--max-dist", type=int, default=1024)
    ap.add_argument("--out", default="mem_hits/crypto_key_candidates.txt")
    args = ap.parse_args()

    pids = [args.pid] if args.pid else find_wechat_appex_pids()
    print(f"scanning pids: {pids}")

    all_pairs = []
    for pid in pids:
        res = scan_pid(pid)
        if not res: continue
        hex32, hex16 = res
        pairs = find_pairs(hex32, hex16, args.max_dist)
        print(f"[{pid}] {len(pairs)} pair candidates (32-hex near 16-hex)")
        for p in pairs:
            all_pairs.append((pid,) + p)

    # Dedup by key content
    seen = set()
    uniq = []
    for p in all_pairs:
        sig = (p[2], p[4])  # (32-hex content, 16-hex content)
        if sig in seen: continue
        seen.add(sig)
        uniq.append(p)

    print(f"\n{len(uniq)} unique (32-hex, 16-hex) pairs\n")

    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    with open(args.out, 'w', encoding='utf-8') as f:
        for pid, addr32, s32, addr16, s16, delta in uniq:
            line = (f"pid={pid} key@0x{addr32:x} iv@0x{addr16:x} "
                    f"dist={delta:+d}\n"
                    f"  key: {s32.decode()}\n"
                    f"  iv:  {s16.decode()}\n")
            f.write(line + "\n")

    # Show top 20
    for pid, addr32, s32, addr16, s16, delta in uniq[:20]:
        print(f"pid={pid} key@0x{addr32:x} iv@0x{addr16:x} dist={delta:+d}")
        print(f"  key: {s32.decode()}")
        print(f"  iv:  {s16.decode()}")
        print()

    print(f"full list written: {args.out}")


if __name__ == "__main__":
    main()
