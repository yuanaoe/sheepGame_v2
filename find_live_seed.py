"""Find the live decrypted mapSeed[4] currently in WeChatAppEx memory.

The game holds serverMapPlayInfo = {code, mapSeed:[int32×4], mapSeed2:"..."}
After seed fetch, mapSeed contains non-zero values.

Strategies:
  1) Find JSON strings "mapSeed":[a,b,c,d] with non-zero a,b,c,d
  2) Find mapSeed2 string and look nearby for 4 consecutive int32 values
  3) Find "serverMapPlayInfo" JSON substring to locate game state
"""
import re
import sys
import struct
from pathlib import Path
from collections import defaultdict

import pymem
from pymem import Pymem

sys.path.insert(0, str(Path(__file__).parent))
from mem_scan_seed import iter_regions, safe_read

# JSON representation: "mapSeed":[123,-456,789,0]
# All 4 values together; very unique pattern
JSON_MAPSEED = re.compile(rb'"mapSeed"\s*:\s*\[\s*(-?\d+)\s*,\s*(-?\d+)\s*,\s*(-?\d+)\s*,\s*(-?\d+)\s*\]')

# JSON: "mapSeed2":"<11 printable ASCII>"
JSON_MAPSEED2 = re.compile(rb'"mapSeed2"\s*:\s*"([!-~]{8,24})"')

# Larger context: serverMapPlayInfo JSON
JSON_SMPI = re.compile(rb'"serverMapPlayInfo"\s*:\s*\{')


def scan_pid(pid):
    pm = Pymem()
    pm.open_process_from_id(pid)

    mapseeds = []
    mapseed2s = []
    smpi_contexts = []

    for base, size, _ in iter_regions(pm.process_handle):
        if size > 256 * 1024 * 1024:
            continue
        buf = safe_read(pm, base, size)
        if not buf:
            continue

        for m in JSON_MAPSEED.finditer(buf):
            a, b, c, d = (int(m.group(i).decode()) for i in range(1, 5))
            mapseeds.append((base + m.start(), a, b, c, d, m.group(0).decode(errors='replace')))

        for m in JSON_MAPSEED2.finditer(buf):
            mapseed2s.append((base + m.start(), m.group(1).decode(errors='replace')))

        for m in JSON_SMPI.finditer(buf):
            end = min(m.start() + 600, len(buf))
            smpi_contexts.append((base + m.start(), buf[m.start():end].decode('utf-8', errors='replace')))

    try: pm.close_process()
    except: pass

    return mapseeds, mapseed2s, smpi_contexts


def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--pid", type=int, default=9864)
    ap.add_argument("--out", default="mem_hits/live_seed.txt")
    args = ap.parse_args()

    print(f"scanning pid {args.pid}...", flush=True)
    mapseeds, mapseed2s, smpi_contexts = scan_pid(args.pid)

    # Deduplicate
    seed_set = set()
    for _, a, b, c, d, _ in mapseeds:
        seed_set.add((a, b, c, d))
    seed2_set = set(s for _, s in mapseed2s)

    print(f"unique mapSeed quads: {len(seed_set)}", flush=True)
    print(f"unique mapSeed2 strings: {len(seed2_set)}", flush=True)
    print(f"serverMapPlayInfo contexts: {len(smpi_contexts)}", flush=True)

    # Print non-zero mapSeed quads (the interesting ones)
    nz = sorted(q for q in seed_set if any(x != 0 for x in q))
    print(f"\n=== NON-ZERO mapSeed quads: {len(nz)} ===", flush=True)
    for q in nz:
        print(f"  [{q[0]}, {q[1]}, {q[2]}, {q[3]}]", flush=True)

    zero = [q for q in seed_set if all(x == 0 for x in q)]
    print(f"\n=== ZERO mapSeed quads: {len(zero)} (placeholder) ===", flush=True)

    print(f"\n=== mapSeed2 strings ===", flush=True)
    for s in sorted(seed2_set):
        print(f"  {s!r}", flush=True)

    # Dump smpi contexts to file
    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    with open(args.out, 'w', encoding='utf-8') as f:
        f.write(f"# NON-ZERO mapSeed quads\n")
        for q in nz:
            f.write(f"[{q[0]}, {q[1]}, {q[2]}, {q[3]}]\n")
        f.write(f"\n# mapSeed2 strings\n")
        for s in sorted(seed2_set):
            f.write(f"{s}\n")
        f.write(f"\n\n# serverMapPlayInfo contexts ({len(smpi_contexts)})\n")
        for addr, ctx in smpi_contexts:
            f.write(f"\n--- @0x{addr:x} ---\n{ctx}\n")

    print(f"\nwrote: {args.out}", flush=True)


if __name__ == "__main__":
    main()
