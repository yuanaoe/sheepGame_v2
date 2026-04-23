"""Find 11-char token strings (candidate mapSeed2) via V8 SeqOneByteString layout.

V8 with pointer compression stores SeqOneByteString as:
  [Map ptr: 4B][Hash: 4B][Length SMI: 4B][ASCII bytes][pad to 4B]

Length SMI for 11 = 11<<1 = 22 = 0x16, so bytes = 16 00 00 00 followed by 11 ASCII.
"""
import re
import sys
from pathlib import Path
from collections import Counter

import pymem
from pymem import Pymem

sys.path.insert(0, str(Path(__file__).parent))
from mem_scan_seed import iter_regions, safe_read

# Length=11 SMI tag = 0x16 (22 = 11<<1), little-endian 4-byte word
PAT_11 = re.compile(rb'\x16\x00\x00\x00([!-~]{11})')

# Also try length 8-16 (typical mapSeed2 length range)
PATS = {n: re.compile((n*2).to_bytes(4, 'little') + b'([!-~]{%d})' % n)
        for n in range(8, 17)}


def scan(pid):
    pm = Pymem()
    pm.open_process_from_id(pid)
    found = {n: Counter() for n in PATS}
    for base, size, _ in iter_regions(pm.process_handle):
        if size > 256 * 1024 * 1024:
            continue
        buf = safe_read(pm, base, size)
        if not buf:
            continue
        for n, pat in PATS.items():
            for m in pat.finditer(buf):
                found[n][m.group(1)] += 1
    try: pm.close_process()
    except: pass
    return found


def looks_like_token(s):
    """Plausible mapSeed2 token: mix of letters and digits, no common words."""
    if not s:
        return False
    txt = s.decode('latin-1')
    has_lower = any(c.islower() for c in txt)
    has_upper = any(c.isupper() for c in txt)
    has_digit = any(c.isdigit() for c in txt)
    # At least 2 of the 3 classes
    classes = has_lower + has_upper + has_digit
    if classes < 2:
        return False
    # Not all printable special chars
    if sum(1 for c in txt if c.isalnum()) < len(txt) * 0.7:
        return False
    # Not a common English word
    common = {b'DOCTYPE', b'function', b'undefined', b'ArrayBuffer', b'Uint8Array',
              b'navigator', b'prototype'}
    for w in common:
        if w in s:
            return False
    return True


def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--pid", type=int, required=True)
    args = ap.parse_args()

    found = scan(args.pid)
    for n in sorted(found.keys()):
        print(f"\n=== length {n}: {len(found[n])} unique ===", flush=True)
        tokens = [(s, cnt) for s, cnt in found[n].items() if looks_like_token(s)]
        tokens.sort(key=lambda x: -x[1])
        print(f"  {len(tokens)} token-like", flush=True)
        for s, cnt in tokens[:30]:
            print(f"    [{cnt}x] {s!r}", flush=True)


if __name__ == "__main__":
    main()
