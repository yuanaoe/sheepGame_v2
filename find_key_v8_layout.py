"""Find AES key/iv by looking for V8 typed-array backing store layout.

V8 with pointer compression stores a Uint8Array length as SMI = value << 1:
  length 16 → 0x20 0x00 0x00 0x00
  length 32 → 0x40 0x00 0x00 0x00
  length 64 → 0x80 0x00 0x00 0x00 (for 64-char hex string case)

Strategy: find bytes matching SMI length prefix, read next N bytes as candidate.
"""
import base64
import re
import sys
import time
import struct
from pathlib import Path
from Crypto.Cipher import AES

import pymem
from pymem import Pymem

sys.path.insert(0, str(Path(__file__).parent))
from mem_scan_seed import iter_regions, safe_read

INFO_B64 = "AXW/lX2pTolG6yBzaEKfkQ=="
TOKEN = b"AZZKqx7bxNV"


def collect_candidates(pid: int):
    """Scan memory for runs of bytes following V8 SMI length prefixes."""
    pm = Pymem()
    pm.open_process_from_id(pid)

    # Collect raw 16/32/64-byte candidates following length prefix
    cands_16 = set()
    cands_32 = set()
    cands_64 = set()

    # Also collect plain (no-prefix) windows — every 16/32/64 byte aligned window
    all_16 = set()  # 4-byte aligned only (to limit count)
    all_32 = set()

    # Patterns for SMI lengths (pointer compressed V8, 32-bit SMI)
    # SMI length 16 = 0x20 0x00 0x00 0x00 or without trailing zeros (varint-aligned)
    # But SMI are aligned 4B in pointer-compressed V8; we can search byte-wise
    n_regions = 0
    total = 0
    for base, size, _ in iter_regions(pm.process_handle):
        if size > 256 * 1024 * 1024:
            continue
        buf = safe_read(pm, base, size)
        if not buf:
            continue
        total += len(buf); n_regions += 1

        # SMI prefix scan (aligned 4B)
        for i in range(0, len(buf) - 68, 4):
            w = buf[i:i+4]
            if w == b'\x20\x00\x00\x00':  # length 16
                if i + 4 + 16 <= len(buf):
                    cands_16.add(bytes(buf[i+4:i+4+16]))
            elif w == b'\x40\x00\x00\x00':  # length 32
                if i + 4 + 32 <= len(buf):
                    cands_32.add(bytes(buf[i+4:i+4+32]))
            elif w == b'\x80\x00\x00\x00':  # length 64
                if i + 4 + 64 <= len(buf):
                    cands_64.add(bytes(buf[i+4:i+4+64]))

    try: pm.close_process()
    except: pass

    print(f"pid {pid}: scanned {total/1024/1024:.0f}MB/{n_regions} regions", flush=True)
    print(f"  16B candidates (length=16 prefix): {len(cands_16):,}", flush=True)
    print(f"  32B candidates (length=32 prefix): {len(cands_32):,}", flush=True)
    print(f"  64B candidates (length=64 prefix): {len(cands_64):,}", flush=True)

    return cands_16, cands_32, cands_64


def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--pid", type=int, required=True)
    args = ap.parse_args()

    cands_16, cands_32, cands_64 = collect_candidates(args.pid)

    # Extend keys: 32B direct + 64B hex-decode
    keys = set(cands_32)
    for s in cands_64:
        # Check if it's 64 printable hex chars
        try:
            txt = s.decode('ascii', errors='strict')
            if all(c in '0123456789abcdefABCDEF' for c in txt):
                keys.add(bytes.fromhex(txt))
        except Exception:
            pass

    # Also try AES-128 keys
    keys_128 = set(cands_16)
    for s in cands_32:
        try:
            txt = s.decode('ascii', errors='strict')
            if all(c in '0123456789abcdefABCDEF' for c in txt):
                keys_128.add(bytes.fromhex(txt))
        except Exception:
            pass

    # IVs
    ivs = set(cands_16)
    for s in cands_32:
        try:
            txt = s.decode('ascii', errors='strict')
            if all(c in '0123456789abcdefABCDEF' for c in txt):
                ivs.add(bytes.fromhex(txt))
        except Exception:
            pass

    keys = [k for k in keys if len(k) == 32]
    keys_128 = [k for k in keys_128 if len(k) == 16]
    ivs = [v for v in ivs if len(v) == 16]

    print(f"\nAES-256 keys={len(keys):,}, AES-128 keys={len(keys_128):,}, ivs={len(ivs):,}", flush=True)
    print(f"Combos: 256={len(keys)*len(ivs):,}  128={len(keys_128)*len(ivs):,}", flush=True)

    info = base64.b64decode(INFO_B64)
    ct = info[3:]

    tries = 0
    found = []
    t0 = time.time()

    for label, key_set in (("AES-256", keys), ("AES-128", keys_128)):
        print(f"\n=== {label} ===", flush=True)
        for k in key_set:
            for v in ivs:
                tries += 1
                try:
                    cipher = AES.new(k, AES.MODE_OFB, iv=v)
                    pt = cipher.decrypt(ct)
                except Exception:
                    continue
                if TOKEN in pt:
                    print(f"\n>>> FOUND {label} <<<", flush=True)
                    print(f"  key ({len(k)}B): {k.hex()} ascii={k!r}", flush=True)
                    print(f"  iv  ({len(v)}B): {v.hex()} ascii={v!r}", flush=True)
                    print(f"  pt: {pt.hex()}  {pt!r}", flush=True)
                    found.append((label, k, v, pt))
                if tries % 1000000 == 0:
                    rate = tries / (time.time() - t0)
                    print(f"  tried {tries:,} ({rate:.0f}/s)", flush=True)

    if not found:
        print(f"\nNo match after {tries:,} V8-layout tries.", flush=True)
    else:
        print(f"\n{len(found)} match(es) found.", flush=True)


if __name__ == "__main__":
    main()
