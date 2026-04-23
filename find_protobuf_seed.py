"""Find decrypted SS2C_GetSeedAck protobuf bytes in memory.

Wire format expected:
  08 <varint>            # code field
  12 10 <16B>            # packed mapSeed[4] int32 = 16 bytes (OR)
  10 <varint> ×4         # non-packed mapSeed[4]
  1a 0b <11 ASCII>       # mapSeed2 field

Strategy: grep for `\x1a\x0b[printable × 11]` and dump surrounding bytes.
This is a very specific pattern — should be nearly unique.
"""
import re
import sys
import struct
from pathlib import Path

import pymem
from pymem import Pymem

sys.path.insert(0, str(Path(__file__).parent))
from mem_scan_seed import iter_regions, safe_read

# Protobuf tag for mapSeed2 (field 3, wire-type 2 = length-delimited string)
# Length = 11 (common mapSeed2 length)
SEED2_PATTERN = re.compile(rb'\x1a\x0b([!-~]{11})')

# Also try other likely mapSeed2 lengths
SEED2_PATTERN_LOOSE = re.compile(rb'\x1a([\x08-\x14])([!-~]{8,20})')


def scan_pid(pid, out_path):
    pm = Pymem()
    pm.open_process_from_id(pid)

    hits_11 = []
    hits_loose = []

    for base, size, _ in iter_regions(pm.process_handle):
        if size > 256 * 1024 * 1024:
            continue
        buf = safe_read(pm, base, size)
        if not buf:
            continue

        for m in SEED2_PATTERN.finditer(buf):
            # Sanity: the preceding bytes must look like protobuf (field 1 code + field 2 mapSeed)
            start = m.start()
            prefix_start = max(0, start - 32)
            prefix = buf[prefix_start:start]
            suffix_start = m.end()
            suffix = buf[suffix_start:min(suffix_start + 16, len(buf))]
            hits_11.append({
                "addr": base + start,
                "mapSeed2": m.group(1).decode(errors='replace'),
                "prefix": prefix.hex(),
                "suffix": suffix.hex(),
            })

        for m in SEED2_PATTERN_LOOSE.finditer(buf):
            seed2 = m.group(2)
            length = m.group(1)[0]
            if len(seed2) != length:
                continue
            if (base + m.start(), length, seed2) in {(h['addr'], 11, h['mapSeed2'].encode()) for h in hits_11}:
                continue
            hits_loose.append({
                "addr": base + m.start(),
                "length": length,
                "mapSeed2": seed2.decode(errors='replace'),
            })

    try: pm.close_process()
    except: pass

    # Filter hits_11: the prefix MUST contain plausible protobuf for mapSeed[4]
    # Look for 0x12 0x10 (field 2, length 16 = packed int32×4)
    # OR 0x10 varint ×4 (non-packed)
    plausible = []
    for h in hits_11:
        prefix = bytes.fromhex(h['prefix'])
        if b'\x12\x10' in prefix or prefix.count(b'\x10') >= 2:
            plausible.append(h)

    print(f"pid {pid}: found {len(hits_11)} seed2(len=11) candidates, "
          f"{len(plausible)} with plausible protobuf prefix", flush=True)

    # Show plausible ones with decoded mapSeed
    print(f"\n=== plausible SS2C_GetSeedAck responses ===", flush=True)
    for h in plausible:
        prefix = bytes.fromhex(h['prefix'])
        # Try to parse: look for 12 10 at the end of prefix area
        idx = prefix.rfind(b'\x12\x10')
        seed_bytes = None
        seed_vals = None
        if idx >= 0 and idx + 2 + 16 <= len(prefix):
            seed_bytes = prefix[idx+2:idx+18]
            if len(seed_bytes) == 16:
                seed_vals = struct.unpack('<4i', seed_bytes)
        print(f"  @0x{h['addr']:x}  mapSeed2={h['mapSeed2']!r}", flush=True)
        print(f"    prefix: {h['prefix']}", flush=True)
        if seed_vals:
            print(f"    *** mapSeed[4] = {seed_vals} ***", flush=True)
        print(f"    suffix: {h['suffix']}", flush=True)

    Path(out_path).parent.mkdir(parents=True, exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(f"# pid {pid}\n\n")
        f.write(f"## plausible ({len(plausible)})\n")
        for h in plausible:
            f.write(f"\n@0x{h['addr']:x}  mapSeed2={h['mapSeed2']!r}\n")
            f.write(f"  prefix: {h['prefix']}\n")
            f.write(f"  suffix: {h['suffix']}\n")
        f.write(f"\n## all seed2 len=11 ({len(hits_11)})\n")
        for h in hits_11:
            f.write(f"@0x{h['addr']:x}  {h['mapSeed2']!r}  prefix={h['prefix']}\n")
        f.write(f"\n## loose seed2 other lengths ({len(hits_loose)})\n")
        for h in hits_loose:
            f.write(f"@0x{h['addr']:x}  len={h['length']}  {h['mapSeed2']!r}\n")
    print(f"\nwrote: {out_path}", flush=True)


def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--pid", type=int, required=True)
    ap.add_argument("--out", default=None)
    args = ap.parse_args()
    out = args.out or f"mem_hits/protobuf_seed_{args.pid}.txt"
    scan_pid(args.pid, out)


if __name__ == "__main__":
    main()
