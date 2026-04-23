"""Repack .wxapkg: 0xBE plain ↔ V1MMWX encrypted + in-place file modify.

算法 (decrypt 的逆向):
  V1MMWX encrypted =
    b"V1MMWX"                                  # 6B magic
    + AES256-CBC(pad(body[0:1023], 0x01), dk, iv="the iv: 16 bytes")  # 1024B ct
    + XOR(body[1023:], ord(appid[-2]))         # rest
  where dk = PBKDF2-HMAC-SHA1(appid, "saltiest", dkLen=32, count=1000)

用法:
  python pack_wxapkg.py --roundtrip <encrypted.wxapkg> <appid>   # 验证加/解密可逆
  python pack_wxapkg.py --modify <encrypted.wxapkg> <appid> <inner_file_name> <new_content_path> <out.wxapkg>
"""
from __future__ import annotations

import argparse
import hashlib
import struct
import sys
from pathlib import Path


def derive_key(appid: str) -> bytes:
    return hashlib.pbkdf2_hmac("sha1", appid.encode(), b"saltiest", 1000, 32)


def encrypt_v1mmwx(plain: bytes, appid: str) -> bytes:
    """0xBE body bytes → V1MMWX on-disk bytes."""
    from Crypto.Cipher import AES
    if len(plain) < 1023:
        raise ValueError(f"plain too small: {len(plain)} < 1023")
    dk = derive_key(appid)
    iv = b"the iv: 16 bytes"
    # AES-CBC on first 1023B with 1-byte 0x01 pad → 1024B ciphertext
    head_pt = plain[:1023] + b"\x01"
    head_ct = AES.new(dk, AES.MODE_CBC, iv).encrypt(head_pt)
    xor_key = ord(appid[-2]) if len(appid) >= 2 else 0x66
    tail_ct = bytes(b ^ xor_key for b in plain[1023:])
    return b"V1MMWX" + head_ct + tail_ct


def decrypt_v1mmwx(enc: bytes, appid: str) -> bytes:
    from Crypto.Cipher import AES
    assert enc[:6] == b"V1MMWX"
    dk = derive_key(appid)
    iv = b"the iv: 16 bytes"
    head_pt = AES.new(dk, AES.MODE_CBC, iv).decrypt(enc[6:6 + 1024])[:-1]
    xor_key = ord(appid[-2]) if len(appid) >= 2 else 0x66
    tail_pt = bytes(b ^ xor_key for b in enc[6 + 1024:])
    return head_pt + tail_pt


# ─── 0xBE format parse + rebuild ───────────────────────────────────────

def parse_be_package(data: bytes) -> tuple[list[dict], bytes]:
    """Returns (entries, body_slice). entries preserve original order.

    Each entry: {'name', 'offset', 'size', 'body'}."""
    assert data[0] == 0xBE, f"bad magic {data[0]:#x}"
    # [0]    0xBE
    # [1-4]  info1 (4B)
    # [5-8]  indexInfoLen (BE)
    # [9-12] bodyInfoLen (BE)
    # [13]   0xED
    # [14-17] fileCount (BE)
    index_len, body_len = struct.unpack(">II", data[5:13])
    assert data[13] == 0xED, f"bad sep {data[13]:#x}"
    pos = 14
    (file_count,) = struct.unpack(">I", data[pos:pos + 4])
    pos += 4
    entries = []
    for _ in range(file_count):
        (name_len,) = struct.unpack(">I", data[pos:pos + 4])
        pos += 4
        name = data[pos:pos + name_len].decode("utf-8")
        pos += name_len
        off, size = struct.unpack(">II", data[pos:pos + 8])
        pos += 8
        entries.append({
            "name": name,
            "offset": off,
            "size": size,
            "body": data[off:off + size],
        })
    # body_start = pos (right after index)
    return entries, data[pos:]


def build_be_package(entries: list[dict]) -> bytes:
    """Rebuild 0xBE package from entries (expects 'name' + 'body'). Assigns offset/size automatically."""
    # Build index section first to know its length
    header_size = 1 + 4 + 4 + 4  # 0xBE + info1 + indexInfoLen + bodyInfoLen
    tail_marker_size = 1  # 0xED
    file_count_size = 4
    # Each entry: 4 (nameLen) + len(name) + 4 (offset) + 4 (size)
    index_entries_size = sum(4 + len(e["name"].encode("utf-8")) + 4 + 4 for e in entries)
    index_total = file_count_size + index_entries_size
    body_start = header_size + tail_marker_size + index_total

    out = bytearray()
    out += b"\xBE"
    out += b"\x00\x00\x00\x00"                   # info1 (placeholder)
    out += struct.pack(">I", index_total)         # indexInfoLen
    # bodyInfoLen = sum of all body sizes
    body_total = sum(len(e["body"]) for e in entries)
    out += struct.pack(">I", body_total)          # bodyInfoLen
    out += b"\xED"
    out += struct.pack(">I", len(entries))

    # Compute body offsets
    cursor = body_start
    for e in entries:
        e["offset"] = cursor
        e["size"] = len(e["body"])
        cursor += e["size"]

    # Now write index entries
    for e in entries:
        name_b = e["name"].encode("utf-8")
        out += struct.pack(">I", len(name_b))
        out += name_b
        out += struct.pack(">II", e["offset"], e["size"])

    # Write bodies in same order
    for e in entries:
        out += e["body"]

    return bytes(out)


# ─── Operations ────────────────────────────────────────────────────────

def roundtrip_test(src: Path, appid: str) -> bool:
    raw = src.read_bytes()
    print(f"[rt] src size={len(raw)}  md5={hashlib.md5(raw).hexdigest()}")
    # 1) decrypt
    plain = decrypt_v1mmwx(raw, appid)
    print(f"[rt] decrypted size={len(plain)}  md5={hashlib.md5(plain).hexdigest()}  magic={plain[0]:#x}")
    # 2) re-encrypt without touching
    reenc = encrypt_v1mmwx(plain, appid)
    ok1 = reenc == raw
    print(f"[rt] re-encrypt (no modify): {'PASS' if ok1 else 'FAIL'}  md5={hashlib.md5(reenc).hexdigest()}")
    if not ok1:
        # diff
        for i in range(min(len(reenc), len(raw))):
            if reenc[i] != raw[i]:
                print(f"[rt]   first diff @ {i}: orig={raw[i]:#x} new={reenc[i]:#x}")
                break
        print(f"[rt]   len orig={len(raw)} new={len(reenc)}")
        return False

    # 3) unpack → repack → compare plain bodies
    entries, _ = parse_be_package(plain)
    print(f"[rt] parsed {len(entries)} entries")
    repacked = build_be_package(entries)
    ok2 = repacked == plain
    print(f"[rt] unpack→repack (no modify): {'PASS' if ok2 else 'FAIL'}  "
          f"md5={hashlib.md5(repacked).hexdigest()}")
    if not ok2:
        for i in range(min(len(repacked), len(plain))):
            if repacked[i] != plain[i]:
                print(f"[rt]   first diff @ {i}: orig={plain[i]:#x} new={repacked[i]:#x}")
                break
        print(f"[rt]   len orig={len(plain)} new={len(repacked)}")
        return False

    # 4) full chain: decrypt → unpack → repack → encrypt
    reenc2 = encrypt_v1mmwx(repacked, appid)
    ok3 = reenc2 == raw
    print(f"[rt] full chain: {'PASS' if ok3 else 'FAIL'}")
    return ok1 and ok2 and ok3


def modify_file(src: Path, appid: str, target_name: str,
                new_body: bytes, dst: Path) -> None:
    raw = src.read_bytes()
    plain = decrypt_v1mmwx(raw, appid)
    entries, _ = parse_be_package(plain)
    hit = None
    for e in entries:
        if e["name"] == target_name or e["name"].endswith(target_name):
            hit = e
            break
    if hit is None:
        avail = [e["name"] for e in entries if "game.js" in e["name"].lower()][:5]
        raise SystemExit(f"target not found: {target_name}\nsimilar: {avail}")
    print(f"[mod] replacing '{hit['name']}': {hit['size']}B → {len(new_body)}B")
    hit["body"] = new_body
    new_plain = build_be_package(entries)
    new_enc = encrypt_v1mmwx(new_plain, appid)
    dst.write_bytes(new_enc)
    print(f"[mod] wrote {dst}  size={len(new_enc)}  md5={hashlib.md5(new_enc).hexdigest()}")


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)

    rt = sub.add_parser("roundtrip", help="验证加/解密可逆性")
    rt.add_argument("src")
    rt.add_argument("appid")

    mod = sub.add_parser("modify", help="替换包内某文件")
    mod.add_argument("src")
    mod.add_argument("appid")
    mod.add_argument("inner", help="包内文件名 (相对, 或 suffix match)")
    mod.add_argument("new_body")
    mod.add_argument("dst")

    args = ap.parse_args()
    if args.cmd == "roundtrip":
        ok = roundtrip_test(Path(args.src), args.appid)
        sys.exit(0 if ok else 1)
    elif args.cmd == "modify":
        body = Path(args.new_body).read_bytes()
        modify_file(Path(args.src), args.appid, args.inner, body, Path(args.dst))


if __name__ == "__main__":
    main()
