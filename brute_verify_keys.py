"""Brute-force ALL (key, iv) combinations from memory candidates against
the captured encrypted request to find the correct AES-OFB key.

Target: captured info = base64 decode of AXW/lX2pTolG6yBzaEKfkQ==
  → 16B = [01][??][??] + 13B ciphertext
  → decrypt should yield `1a 0b 41 5a 5a 4b 71 78 37 62 78 4e 56` (protobuf C2SS_GetSeed{seed:"AZZKqx7bxNV"})
"""
import base64
import re
from pathlib import Path
from Crypto.Cipher import AES

INFO_B64 = "AXW/lX2pTolG6yBzaEKfkQ=="
# Expected plaintext content: protobuf `{seed: "AZZKqx7bxNV"}` = 1a 0b + "AZZKqx7bxNV"
# The 3B header is header=1, + 2 unknown bytes, so after the 3B plain header, 13B ciphertext
# The 13B plaintext should equal 1a 0b "AZZKqx7bxNV"
EXPECTED_VARIANTS = [
    bytes.fromhex("1a0b") + b"AZZKqx7bxNV",  # field 3
    bytes.fromhex("0a0b") + b"AZZKqx7bxNV",  # field 1
    bytes.fromhex("120b") + b"AZZKqx7bxNV",  # field 2
    bytes.fromhex("220b") + b"AZZKqx7bxNV",  # field 4
]
EXPECTED = EXPECTED_VARIANTS[0]  # backward compat

cand_path = Path("mem_hits/crypto_key_printable.txt")

# Parse all unique keys and ivs
keys = set()
ivs = set()
with cand_path.open() as f:
    for line in f:
        line = line.strip()
        if line.startswith("key:"):
            keys.add(line.split(":", 1)[1].strip())
        elif line.startswith("iv:"):
            ivs.add(line.split(":", 1)[1].strip())

# Filter strict lengths
keys = {k for k in keys if len(k) == 32}
ivs = {v for v in ivs if len(v) == 16}
print(f"{len(keys)} unique 32-byte keys, {len(ivs)} unique 16-byte ivs")
print(f"{len(keys)*len(ivs):,} total combos")

info = base64.b64decode(INFO_B64)
ct = info[3:]
print(f"ciphertext len={len(ct)}, expected plaintext len={len(EXPECTED)}")

if len(ct) != len(EXPECTED):
    print(f"WARN: lengths differ ({len(ct)} vs {len(EXPECTED)})")

tries = 0
for k in keys:
    kb = k.encode()
    for v in ivs:
        vb = v.encode()
        tries += 1
        try:
            cipher = AES.new(kb, AES.MODE_OFB, iv=vb)
            pt = cipher.decrypt(ct)
        except Exception:
            continue
        if any(pt == ev for ev in EXPECTED_VARIANTS):
            print(f"\n✓✓✓ FOUND ✓✓✓")
            print(f"  key: {k}")
            print(f"  iv:  {v}")
            print(f"  plaintext: {pt.hex()}")
            import sys; sys.exit(0)
        # check if plaintext contains the token
        if b"AZZKqx7bxNV" in pt:
            print(f"  CLOSE: k={k} iv={v} pt={pt!r}")
        if tries % 100000 == 0:
            print(f"  tried {tries:,}")

print(f"\nTried {tries:,} combinations. No match.")
