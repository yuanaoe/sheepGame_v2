"""把 harvest/sheep_tiles/blocks/<theme>/ 的所有 tile 平铺成一张大图."""
from __future__ import annotations

import math
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

PROJECT_ROOT = Path(__file__).resolve().parent
SRC = PROJECT_ROOT / "harvest" / "sheep_tiles" / "blocks"


def make_overview(theme_dir: Path, out: Path, cols: int = 4) -> Path:
    tiles = sorted(theme_dir.glob("block_*.png"),
                   key=lambda p: int(p.stem.split("_")[1]))
    if not tiles:
        print(f"[skip] {theme_dir} 空")
        return None
    imgs = [Image.open(p).convert("RGBA") for p in tiles]
    # Uniform size: take max
    w = max(i.width for i in imgs)
    h = max(i.height for i in imgs)
    rows = math.ceil(len(imgs) / cols)
    gap = 16
    label_h = 28
    mw = cols * w + (cols + 1) * gap
    mh = rows * (h + label_h) + (rows + 1) * gap + 40
    canvas = Image.new("RGBA", (mw, mh), (245, 240, 220, 255))
    draw = ImageDraw.Draw(canvas)
    try:
        font = ImageFont.truetype("simhei.ttf", 18)
        title_font = ImageFont.truetype("simhei.ttf", 24)
    except Exception:
        font = ImageFont.load_default()
        title_font = font
    draw.text((gap, 8), theme_dir.name, fill=(60, 60, 60), font=title_font)
    for idx, (p, img) in enumerate(zip(tiles, imgs)):
        r, c = divmod(idx, cols)
        x = gap + c * (w + gap)
        y = 40 + gap + r * (h + label_h + gap)
        # center the tile in cell
        canvas.alpha_composite(img, (x + (w - img.width) // 2,
                                     y + (h - img.height) // 2))
        draw.text((x, y + h + 4), p.stem, fill=(40, 40, 40), font=font)
    canvas.convert("RGB").save(out)
    return out


if __name__ == "__main__":
    for theme_dir in sorted(SRC.iterdir(), key=lambda d: int(d.name[5:])):
        if not theme_dir.is_dir():
            continue
        out = SRC / f"_overview_{theme_dir.name}.png"
        r = make_overview(theme_dir, out)
        if r:
            imgs = list(theme_dir.glob("block_*.png"))
            print(f"[OK] {theme_dir.name}: {len(imgs)} tiles -> {out}")
