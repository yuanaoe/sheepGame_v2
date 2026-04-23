"""从微信 gamecaches/ 提取羊了个羊的 tile 原图.

步骤:
  1) 读 cacheList.json: URL → local_cached_file
  2) 读 resources/config.*.json: path(block/themeN/block_M) → compressed_uuid
  3) 解压 compressed_uuid → full_uuid (base64 decode[2:] + prefix[:2])
  4) 对每个 block/item 的 full_uuid 在 cacheList URL 中查找 native PNG, 拷贝+重命名
     → harvest/sheep_tiles/blocks/themeN/block_M.png
     → harvest/sheep_tiles/items/<n>.png
     → harvest/sheep_tiles/items-big/<n>.png

用法:
  python harvest_sheep_tiles.py                   # 拷全部 已缓存的
  python harvest_sheep_tiles.py --theme 1,2,3     # 只拷特定主题
"""
from __future__ import annotations

import argparse
import base64
import json
import shutil
from pathlib import Path

CACHE_ROOT = Path(
    r"C:\Users\metis\AppData\Roaming\Tencent\xwechat\radium\users"
    r"\989c1b33f78fff107b71e05aa826fd1c\applet\local\wx141bfb9b73c970a9"
    r"\usr\gamecaches"
)
PROJECT_ROOT = Path(__file__).resolve().parent
OUT_ROOT = PROJECT_ROOT / "harvest" / "sheep_tiles"


def decompress_uuid(s: str) -> str | None:
    """Cocos 压缩 UUID (22 chars) → 36-char full UUID."""
    if len(s) != 22:
        return None
    prefix = s[:2]
    try:
        raw = base64.b64decode(s[2:]).hex()
    except Exception:
        return None
    if len(raw) != 30:
        return None
    full = prefix + raw
    return f"{full[0:8]}-{full[8:12]}-{full[12:16]}-{full[16:20]}-{full[20:32]}"


def find_resources_config(cache_index: dict) -> Path | None:
    for url, info in cache_index["files"].items():
        if "/resources/config." in url and url.endswith(".json"):
            return CACHE_ROOT / info["url"].replace("wxfile://usr/gamecaches/", "")
    return None


def build_uuid_to_png(cache_index: dict) -> dict[str, Path]:
    """full_uuid → 本地 PNG 路径."""
    m = {}
    for url, info in cache_index["files"].items():
        if not url.endswith(".png"):
            continue
        if "/resources/native/" not in url:
            continue
        # URL: .../native/<2h>/<full-uuid>.<hash>.png
        fname = url.rsplit("/", 1)[1]
        full_uuid = fname.rsplit(".", 2)[0]
        local = CACHE_ROOT / info["url"].replace("wxfile://usr/gamecaches/", "")
        m[full_uuid] = local
    return m


def collect_block_tiles(cfg: dict) -> list[tuple[str, int, str]]:
    """返回 [(theme, block_id, full_uuid), ...] for block/themeN/block_M."""
    out = []
    for idx_str, val in cfg["paths"].items():
        name = val[0]
        if not name.startswith("block/theme") or "/block_" not in name:
            continue
        # block/themeN/block_M
        parts = name.split("/")
        theme = parts[1]  # "theme1"
        block = parts[2]  # "block_1"
        comp_uuid = cfg["uuids"][int(idx_str)]
        full = decompress_uuid(comp_uuid)
        if full:
            out.append((theme, block, full))
    return out


def collect_items(cfg: dict, subpath: str) -> list[tuple[str, str]]:
    """返回 [(item_id, full_uuid), ...] for e.g. item/image/<id>."""
    out = []
    for idx_str, val in cfg["paths"].items():
        name = val[0]
        if not name.startswith(subpath + "/"):
            continue
        item_id = name.rsplit("/", 1)[1]
        comp_uuid = cfg["uuids"][int(idx_str)]
        full = decompress_uuid(comp_uuid)
        if full:
            out.append((item_id, full))
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--theme", help="只拷特定主题 (逗号分隔, eg '1,2,3')")
    ap.add_argument("--items", action="store_true", help="也拷 item/image/*")
    args = ap.parse_args()

    cache_index = json.loads((CACHE_ROOT / "cacheList.json").read_text("utf8"))
    print(f"cacheList: {len(cache_index['files'])} 条")

    cfg_path = find_resources_config(cache_index)
    if not cfg_path or not cfg_path.exists():
        print("[!] 没找到 resources/config 本地缓存, 请在微信里打开羊了个羊")
        return
    print(f"resources config: {cfg_path.name}")
    cfg = json.loads(cfg_path.read_text("utf8"))

    uuid2png = build_uuid_to_png(cache_index)
    print(f"本地已缓存 PNG: {len(uuid2png)}")

    # -- blocks --
    blocks = collect_block_tiles(cfg)
    print(f"\nblock 总条目 (理论): {len(blocks)}")

    theme_filter = None
    if args.theme:
        theme_filter = {f"theme{t.strip()}" for t in args.theme.split(",")}
        print(f"过滤主题: {theme_filter}")

    ok = missing = 0
    themes_with_data = set()
    for theme, block, full in blocks:
        if theme_filter and theme not in theme_filter:
            continue
        png = uuid2png.get(full)
        if not png:
            missing += 1
            continue
        dst = OUT_ROOT / "blocks" / theme / f"{block}.png"
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(png, dst)
        ok += 1
        themes_with_data.add(theme)
    print(f"拷贝 block: OK={ok}  缺失(未下载)={missing}")
    if themes_with_data:
        print(f"覆盖主题: {sorted(themes_with_data, key=lambda t: int(t[5:]))}")

    # -- items --
    if args.items:
        for kind, sub in [("items", "item/image"), ("items-big", "item/image-big")]:
            entries = collect_items(cfg, sub)
            ok = missing = 0
            for iid, full in entries:
                png = uuid2png.get(full)
                if not png:
                    missing += 1
                    continue
                dst = OUT_ROOT / kind / f"{iid}.png"
                dst.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(png, dst)
                ok += 1
            print(f"拷贝 {kind}: OK={ok}  缺失={missing}  (总 {len(entries)})")

    print(f"\n输出: {OUT_ROOT}")


if __name__ == "__main__":
    main()
