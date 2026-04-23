"""用抓包的加密 info 字段暴力验证内存里找到的 key/iv 候选.

已抓的 request info:
  Base64: AXW/lX2pTolG6yBzaEKfkQ==
  = 16 bytes: [01][??][??] + 13B AES-OFB cipher of protobuf C2SS_GetSeed{seed:"AZZKqx7bxNV"}

正确 key 解出的明文 13B 应该包含 ASCII "AZZKqx7bxNV".
"""
import base64
from pathlib import Path
from Crypto.Cipher import AES

# Known encrypted request from capture (previous session)
INFO_B64 = "AXW/lX2pTolG6yBzaEKfkQ=="
KNOWN_TOKEN = b"AZZKqx7bxNV"

# Parse candidates
CAND_PATH = Path("mem_hits/crypto_key_candidates.txt")


def parse_candidates():
    pairs = []
    with CAND_PATH.open() as f:
        key = iv = None
        for line in f:
            line = line.strip()
            if line.startswith("key:"):
                key = line.split(":", 1)[1].strip()
            elif line.startswith("iv:"):
                iv = line.split(":", 1)[1].strip()
                if key and iv:
                    pairs.append((key, iv))
                key = iv = None
    return pairs


def try_decrypt(key_ascii: str, iv_ascii: str, ciphertext: bytes) -> bytes:
    """key/iv are 32 and 16 ASCII chars, used as-is as bytes (utf8.toBytes behavior)."""
    key = key_ascii.encode()  # 32 bytes
    iv = iv_ascii.encode()    # 16 bytes
    if len(key) != 32 or len(iv) != 16:
        return b""
    try:
        # OFB mode — not in PyCryptodome by default for block size != 16? Let's check
        cipher = AES.new(key, AES.MODE_OFB, iv=iv)
        return cipher.decrypt(ciphertext)
    except Exception as e:
        return b""


def main():
    info = base64.b64decode(INFO_B64)
    print(f"info bytes: {info.hex()}  len={len(info)}")
    header = info[:3]
    ct = info[3:]
    print(f"header={header.hex()}  ct={ct.hex()}  len(ct)={len(ct)}")

    pairs = parse_candidates()
    print(f"\nloaded {len(pairs)} candidates\n")

    hits = []
    for k, v in pairs:
        pt = try_decrypt(k, v, ct)
        if KNOWN_TOKEN in pt:
            print(f"✓ HIT: key={k} iv={v}")
            print(f"       plaintext: {pt.hex()} = {pt!r}")
            hits.append((k, v, pt))

    if not hits:
        print("No hit. Dumping top 10 decryptions for manual inspection:")
        for k, v in pairs[:10]:
            pt = try_decrypt(k, v, ct)
            print(f"  {k[:16]}.../{v[:8]}... → {pt.hex()}  {pt!r}")


if __name__ == "__main__":
    main()
