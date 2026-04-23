"""Brute force AES using V8 SeqOneByteString tokens as key/iv candidates.

V8 SeqOneByteString layout with pointer compression:
  [Map ptr: 4B][Hash: 4B][Length SMI: 4B = n<<1][n ASCII chars][pad]

Extract 16-char and 32-char ASCII strings as IV/key candidates, then brute.
Much smaller search space than raw [!-~]{32} scans.
"""
import base64
import re
import sys
import time
import struct
from pathlib import Path
from Crypto.Cipher import AES
from collections import Counter

import pymem
from pymem import Pymem

sys.path.insert(0, str(Path(__file__).parent))
from mem_scan_seed import iter_regions, safe_read

INFO_B64 = "AXW/lX2pTolG6yBzaEKfkQ=="
TOKEN = b"AZZKqx7bxNV"


def scan_seq_strings(pid, lengths):
    """Return dict {length: Counter(bytes)} of V8 SeqOneByteString instances."""
    pm = Pymem()
    pm.open_process_from_id(pid)
    pats = {n: re.compile((n*2).to_bytes(4, 'little') + b'([!-~]{%d})' % n)
            for n in lengths}
    out = {n: Counter() for n in lengths}
    n_regions = 0; total = 0
    for base, size, _ in iter_regions(pm.process_handle):
        if size > 256 * 1024 * 1024:
            continue
        buf = safe_read(pm, base, size)
        if not buf:
            continue
        total += len(buf); n_regions += 1
        for n, pat in pats.items():
            for m in pat.finditer(buf):
                out[n][m.group(1)] += 1
    try: pm.close_process()
    except: pass
    print(f"pid {pid}: scanned {total/1024/1024:.0f}MB / {n_regions} regions", flush=True)
    for n in lengths:
        print(f"  length={n}: {len(out[n])} unique strings", flush=True)
    return out


def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--pid", type=int, required=True)
    ap.add_argument("--min-count", type=int, default=1,
                    help="Only try strings appearing at least this many times")
    args = ap.parse_args()

    strings = scan_seq_strings(args.pid, [16, 24, 32, 64])

    # Keys
    k256_direct = [s for s, c in strings[32].items() if c >= args.min_count]
    k256_hex    = []
    for s, c in strings[64].items():
        if c < args.min_count: continue
        try:
            if all(chr(b) in '0123456789abcdefABCDEF' for b in s):
                k256_hex.append(bytes.fromhex(s.decode()))
        except Exception: pass
    k128_direct = [s for s, c in strings[16].items() if c >= args.min_count]
    k128_hex    = []
    for s, c in strings[32].items():
        if c < args.min_count: continue
        try:
            if all(chr(b) in '0123456789abcdefABCDEF' for b in s):
                k128_hex.append(bytes.fromhex(s.decode()))
        except Exception: pass

    # IVs
    iv_direct = [s for s, c in strings[16].items() if c >= args.min_count]
    iv_hex    = []
    for s, c in strings[32].items():
        if c < args.min_count: continue
        try:
            if all(chr(b) in '0123456789abcdefABCDEF' for b in s):
                iv_hex.append(bytes.fromhex(s.decode()))
        except Exception: pass

    keys_256 = list(set(k256_direct + k256_hex))
    keys_128 = list(set(k128_direct + k128_hex))
    keys_192 = list(set(s for s, c in strings[24].items() if c >= args.min_count))
    ivs      = list(set(iv_direct + iv_hex))

    keys_256 = [k for k in keys_256 if len(k) == 32]
    keys_192 = [k for k in keys_192 if len(k) == 24]
    keys_128 = [k for k in keys_128 if len(k) == 16]
    ivs      = [v for v in ivs if len(v) == 16]

    print(f"\nAES-256 key candidates (direct+hex): {len(keys_256)}", flush=True)
    print(f"AES-192 key candidates: {len(keys_192)}", flush=True)
    print(f"AES-128 key candidates (direct+hex): {len(keys_128)}", flush=True)
    print(f"IV candidates (direct+hex): {len(ivs)}", flush=True)
    total = (len(keys_256) + len(keys_192) + len(keys_128)) * len(ivs)
    print(f"Total combos: {total:,}\n", flush=True)

    info = base64.b64decode(INFO_B64)
    ct = info[3:]

    tries = 0; found = []
    t0 = time.time()
    for label, keys in (("AES-256", keys_256), ("AES-192", keys_192), ("AES-128", keys_128)):
        for k in keys:
            for v in ivs:
                tries += 1
                try:
                    cipher = AES.new(k, AES.MODE_OFB, iv=v)
                    pt = cipher.decrypt(ct)
                except Exception:
                    continue
                if TOKEN in pt:
                    print(f"\n>>> FOUND {label} <<<", flush=True)
                    print(f"  key ({len(k)}B): {k.hex()}", flush=True)
                    print(f"  key ascii: {k!r}", flush=True)
                    print(f"  iv  ({len(v)}B): {v.hex()}", flush=True)
                    print(f"  iv ascii: {v!r}", flush=True)
                    print(f"  pt: {pt.hex()}  {pt!r}", flush=True)
                    found.append((label, k, v, pt))
                if tries % 100000 == 0:
                    rate = tries / (time.time() - t0)
                    print(f"  [{label}] tried {tries:,} ({rate:.0f}/s)", flush=True)

    print(f"\n{'FOUND' if found else 'No match'} after {tries:,} tries.", flush=True)


if __name__ == "__main__":
    main()
