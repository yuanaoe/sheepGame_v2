"""解包 .wxapkg (0xBE magic, 已解密) → 还原原始 js/json/图片/wxss.

格式:
  [0]     = 0xBE
  [1-4]   = info1 (4B, usually 0)
  [5-8]   = indexInfoLen  (uint32 BE)
  [9-12]  = bodyInfoLen   (uint32 BE)
  [13]    = 0xED
  [14-17] = fileCount (uint32 BE)
  后续 fileCount × (nameLen:uint32 BE, name:bytes, offset:uint32 BE, size:uint32 BE)

用法:
  python unpack_wxapkg.py <src.wxapkg> <dst_dir>
  python unpack_wxapkg.py --dir harvest/decrypted --out harvest/unpacked
"""
from __future__ import annotations

import argparse
import struct
import sys
from pathlib import Path


def unpack_one(src: Path, dst_dir: Path) -> list[tuple[str, int, int]]:
    data = src.read_bytes()
    if data[0] != 0xBE:
        print(f"[!] {src}: magic={data[0]:#x}, 期望 0xBE, skip")
        return []
    if data[13] != 0xED:
        print(f"[!] {src}: byte13={data[13]:#x}, 期望 0xED, skip")
        return []

    pos = 14
    (file_count,) = struct.unpack(">I", data[pos:pos + 4])
    pos += 4

    entries = []
    for _ in range(file_count):
        (name_len,) = struct.unpack(">I", data[pos:pos + 4])
        pos += 4
        name = data[pos:pos + name_len].decode("utf-8", errors="replace")
        pos += name_len
        offset, size = struct.unpack(">II", data[pos:pos + 8])
        pos += 8
        entries.append((name, offset, size))

    dst_dir.mkdir(parents=True, exist_ok=True)
    for name, offset, size in entries:
        rel = name.lstrip("/\\")
        target = dst_dir / rel
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data[offset:offset + size])

    return entries


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src", nargs="?", help=".wxapkg 文件")
    ap.add_argument("dst", nargs="?", help="输出目录")
    ap.add_argument("--dir", help="批量: 处理目录下所有 *.wxapkg")
    ap.add_argument("--out", help="批量输出根目录 (默认 harvest/unpacked)")
    args = ap.parse_args()

    if args.dir:
        root = Path(args.dir)
        out_root = Path(args.out) if args.out else Path("harvest/unpacked")
        total_files = 0
        total_pkgs = 0
        for wx in sorted(root.rglob("*.wxapkg")):
            rel = wx.relative_to(root).with_suffix("")
            dst = out_root / rel
            entries = unpack_one(wx, dst)
            print(f"[OK] {wx.name}: {len(entries)} files -> {dst}")
            total_files += len(entries)
            total_pkgs += 1
        print(f"\n共 {total_pkgs} 包, {total_files} 文件")
    elif args.src:
        dst = Path(args.dst) if args.dst else Path(args.src).with_suffix("")
        entries = unpack_one(Path(args.src), dst)
        print(f"[OK] {len(entries)} files -> {dst}")
    else:
        ap.print_help()
        sys.exit(1)


if __name__ == "__main__":
    main()
