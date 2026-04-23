"""把 templates/ 下每个瓦片 (元素 + 背景.png 合成 + 游戏内调色) 导出到 sim_assets/.

生成:
  sim_assets/<name>.png   单张瓦片 (全分辨率, 同 templates 尺寸)
  sim_assets/_overview.png  全部瓦片拼到一张图方便肉眼核对
"""
from __future__ import annotations

import math
import sys
from pathlib import Path

from PIL import Image

PROJECT_ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(PROJECT_ROOT))
import sim_ui

TEMPLATE_DIR = PROJECT_ROOT / "templates"
OUT_DIR = PROJECT_ROOT / "sim_assets"
OUT_DIR.mkdir(exist_ok=True)

bg = Image.open(TEMPLATE_DIR / "背景.png").convert("RGBA")
tiles = {}
for p in sorted(TEMPLATE_DIR.glob("*.png")):
    name = p.stem
    if "_" in name or name == "背景":
        continue
    tile = Image.open(p).convert("RGBA")
    if tile.size != bg.size:
        # 源尺寸有差异才拉伸, 否则直接 alpha_composite 保原锐度
        tile = tile.resize(bg.size, Image.LANCZOS)
    comp = bg.copy()
    comp.alpha_composite(tile)
    # 不做亮度/饱和/模糊调整, 保持源清晰度
    comp.save(OUT_DIR / f"{name}.png")
    tiles[name] = comp

print(f"[OK] 导出 {len(tiles)} 张到 {OUT_DIR}")
for name in sorted(tiles):
    print(f"  {name}.png  {tiles[name].size}")

# 做一张 overview 方便 Claude / 用户一次看全
cols = 4
rows = math.ceil(len(tiles) / cols)
tw, th = next(iter(tiles.values())).size
gap = 24
mw = cols * tw + (cols + 1) * gap
mh = rows * th + (rows + 1) * gap + 40
mont = Image.new("RGBA", (mw, mh), (240, 240, 232, 255))
from PIL import ImageDraw, ImageFont
draw = ImageDraw.Draw(mont)
try:
    font = ImageFont.truetype("simhei.ttf", 22)
except Exception:
    font = ImageFont.load_default()
for i, (name, img) in enumerate(sorted(tiles.items())):
    r, c = divmod(i, cols)
    x = gap + c * (tw + gap)
    y = 40 + gap + r * (th + gap)
    mont.alpha_composite(img, (x, y))
    draw.text((x, y + th + 2), name, fill=(60, 60, 60), font=font)
mont.convert("RGB").save(OUT_DIR / "_overview.png")
print(f"[OK] 汇总图 -> {OUT_DIR / '_overview.png'}")
