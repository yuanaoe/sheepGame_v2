"""Brute force ALL printable ASCII strings as potential (key, iv), for all
AES key sizes (16/24/32), against captured encrypted request.
"""
import base64
import re
from pathlib import Path
from Crypto.Cipher import AES

import pymem
from pymem import Pymem
import sys
sys.path.insert(0, str(Path(__file__).parent))
from mem_scan_seed import iter_regions, safe_read

INFO_B64 = "AXW/lX2pTolG6yBzaEKfkQ=="
TOKEN = b"AZZKqx7bxNV"

def scan_ascii_strings(pid: int, lengths: list):
    """Return dict of {length: set(bytes)} of printable ASCII runs of exactly those lengths."""
    pm = Pymem()
    pm.open_process_from_id(pid)
    out = {n: set() for n in lengths}
    patterns = {n: re.compile(rb'(?:^|[^!-~])([!-~]{%d})(?:$|[^!-~])' % n) for n in lengths}
    n_regions = 0
    total = 0
    for base, size, _ in iter_regions(pm.process_handle):
        if size > 256 * 1024 * 1024: continue
        buf = safe_read(pm, base, size)
        if not buf: continue
        total += len(buf); n_regions += 1
        for n, pat in patterns.items():
            for m in pat.finditer(buf):
                out[n].add(m.group(1))
    try: pm.close_process()
    except: pass
    print(f"pid {pid}: scanned {total/1024/1024:.0f}MB across {n_regions} regions")
    for n in lengths:
        print(f"  length={n}: {len(out[n])} uniq")
    return out


def main():
    pid = 9864
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--pid", type=int, default=9864)
    args = ap.parse_args()

    strings = scan_ascii_strings(args.pid, [16, 24, 32])

    info = base64.b64decode(INFO_B64)
    ct = info[3:]
    print(f"\nct hex: {ct.hex()} ({len(ct)} bytes)")
    print(f"Target: plaintext ends with {TOKEN!r}")

    ivs = strings[16]
    print(f"\nTrying AES-256 (keylen=32): {len(strings[32])} keys × {len(ivs)} ivs = {len(strings[32])*len(ivs):,}")
    print(f"Trying AES-192 (keylen=24): {len(strings[24])} keys × {len(ivs)} ivs = {len(strings[24])*len(ivs):,}")
    print(f"Trying AES-128 (keylen=16): {len(strings[16])} keys × {len(ivs)} ivs = {len(strings[16])*len(ivs):,}")

    tries = 0
    found = []
    import time
    t0 = time.time()
    for keysize_label, keys in (("AES-256", strings[32]),
                                 ("AES-192", strings[24]),
                                 ("AES-128", strings[16])):
        print(f"\n=== {keysize_label} ===")
        for k in keys:
            for v in ivs:
                tries += 1
                try:
                    cipher = AES.new(k, AES.MODE_OFB, iv=v)
                    pt = cipher.decrypt(ct)
                except Exception:
                    continue
                if TOKEN in pt:
                    print(f"\n✓✓✓ FOUND {keysize_label} ✓✓✓")
                    print(f"  key ({len(k)}B): {k!r}")
                    print(f"  iv  ({len(v)}B): {v!r}")
                    print(f"  plaintext: {pt.hex()}  {pt!r}")
                    found.append((keysize_label, k, v, pt))
                if tries % 500000 == 0:
                    rate = tries / (time.time()-t0)
                    print(f"  tried {tries:,} ({rate:.0f}/s)")

    if not found:
        print(f"\nNo match after {tries:,} tries.")
    else:
        print(f"\n{len(found)} matches found.")


if __name__ == "__main__":
    main()
