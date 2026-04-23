"""Brute force AES key/iv as hex strings (much smaller search space).

Tries 4 interpretations of each memory hex run:
  - 32-char hex → 32 ASCII bytes (AES-256 direct, matches utf8.toBytes on hex string)
  - 64-char hex → hex_decode → 32 raw bytes (AES-256 binary)
  - 16-char hex → 16 ASCII bytes (IV direct)
  - 32-char hex → hex_decode → 16 raw bytes (IV binary)

Also tries AES-128:
  - 16-char hex → 16 ASCII bytes
  - 32-char hex → hex_decode → 16 raw bytes
"""
import base64
import re
import sys
import time
from pathlib import Path
from Crypto.Cipher import AES

import pymem
from pymem import Pymem

sys.path.insert(0, str(Path(__file__).parent))
from mem_scan_seed import iter_regions, safe_read

INFO_B64 = "AXW/lX2pTolG6yBzaEKfkQ=="
TOKEN = b"AZZKqx7bxNV"

HEX_16 = re.compile(rb'(?:^|[^0-9a-fA-F])([0-9a-fA-F]{16})(?:$|[^0-9a-fA-F])')
HEX_32 = re.compile(rb'(?:^|[^0-9a-fA-F])([0-9a-fA-F]{32})(?:$|[^0-9a-fA-F])')
HEX_64 = re.compile(rb'(?:^|[^0-9a-fA-F])([0-9a-fA-F]{64})(?:$|[^0-9a-fA-F])')


def scan_hex_runs(pid: int):
    pm = Pymem()
    pm.open_process_from_id(pid)
    h16, h32, h64 = set(), set(), set()
    n_regions = 0
    total = 0
    for base, size, _ in iter_regions(pm.process_handle):
        if size > 256 * 1024 * 1024:
            continue
        buf = safe_read(pm, base, size)
        if not buf:
            continue
        total += len(buf); n_regions += 1
        for m in HEX_16.finditer(buf):
            h16.add(m.group(1).lower())
        for m in HEX_32.finditer(buf):
            h32.add(m.group(1).lower())
        for m in HEX_64.finditer(buf):
            h64.add(m.group(1).lower())
    try: pm.close_process()
    except: pass
    print(f"pid {pid}: scanned {total/1024/1024:.0f}MB across {n_regions} regions", flush=True)
    print(f"  hex16 uniq: {len(h16)}", flush=True)
    print(f"  hex32 uniq: {len(h32)}", flush=True)
    print(f"  hex64 uniq: {len(h64)}", flush=True)
    return h16, h32, h64


def build_key_candidates(h16, h32, h64):
    """Return list of (label, key_bytes) for AES-256, AES-128."""
    keys_256 = []
    for s in h32:
        keys_256.append(("256_ascii_hex", s))  # 32 ASCII bytes
    for s in h64:
        try:
            raw = bytes.fromhex(s.decode())
            keys_256.append(("256_raw_hex",  raw))  # 32 raw bytes
        except Exception:
            pass
    keys_128 = []
    for s in h16:
        keys_128.append(("128_ascii_hex", s))
    for s in h32:
        try:
            raw = bytes.fromhex(s.decode())
            keys_128.append(("128_raw_hex", raw))
        except Exception:
            pass
    return keys_256, keys_128


def build_iv_candidates(h16, h32):
    ivs = []
    for s in h16:
        ivs.append(("iv_ascii_hex", s))  # 16 ASCII bytes
    for s in h32:
        try:
            raw = bytes.fromhex(s.decode())
            ivs.append(("iv_raw_hex", raw))  # 16 raw bytes
        except Exception:
            pass
    return ivs


def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--pid", type=int, default=9864)
    args = ap.parse_args()

    h16, h32, h64 = scan_hex_runs(args.pid)
    keys_256, keys_128 = build_key_candidates(h16, h32, h64)
    ivs = build_iv_candidates(h16, h32)

    info = base64.b64decode(INFO_B64)
    ct = info[3:]
    print(f"\nct hex: {ct.hex()} ({len(ct)} bytes)", flush=True)
    print(f"Target: plaintext contains {TOKEN!r}", flush=True)

    print(f"\nAES-256 keys: {len(keys_256)}, AES-128 keys: {len(keys_128)}, ivs: {len(ivs)}", flush=True)
    print(f"Total combos: AES-256={len(keys_256)*len(ivs):,} + AES-128={len(keys_128)*len(ivs):,}", flush=True)

    tries = 0
    found = []
    t0 = time.time()

    for key_set_label, key_set in (("AES-256", keys_256), ("AES-128", keys_128)):
        print(f"\n=== {key_set_label} ===", flush=True)
        for klabel, k in key_set:
            for vlabel, v in ivs:
                if len(k) != (32 if key_set_label == "AES-256" else 16):
                    continue
                if len(v) != 16:
                    continue
                tries += 1
                try:
                    cipher = AES.new(k, AES.MODE_OFB, iv=v)
                    pt = cipher.decrypt(ct)
                except Exception:
                    continue
                if TOKEN in pt:
                    print(f"\n>>> FOUND {key_set_label} <<<", flush=True)
                    print(f"  key[{klabel}] ({len(k)}B): {k!r}", flush=True)
                    print(f"  iv [{vlabel}] ({len(v)}B): {v!r}", flush=True)
                    print(f"  pt: {pt.hex()}  {pt!r}", flush=True)
                    found.append((key_set_label, klabel, k, vlabel, v, pt))
                if tries % 250000 == 0:
                    rate = tries / (time.time() - t0)
                    print(f"  tried {tries:,} ({rate:.0f}/s)", flush=True)

    if not found:
        print(f"\nNo match after {tries:,} hex tries.", flush=True)
    else:
        print(f"\n{len(found)} match(es) found.", flush=True)


if __name__ == "__main__":
    main()
