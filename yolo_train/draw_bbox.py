"""在图上画出 BOARD_BBOX + SLOT_BBOX 让用户核对位置."""
import os
import sys
from pathlib import Path
import cv2
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from sheep_core.image_utils import imread_u as _imread_u
from games.sheep.detect import DEFAULT_BOARD_BBOX, DEFAULT_SLOT_BBOX, SLOT_CAPACITY

SRCS = ["test111/step_044.png", "test111/step_138.png", "test111/step_007.png"]


def draw_one(src):
    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    img = _imread_u(src)
    pil = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
    draw = ImageDraw.Draw(pil)
    font = ImageFont.truetype("C:/Windows/Fonts/msyh.ttc", 20)

    # BOARD_BBOX 蓝色
    bx0, by0, bx1, by1 = DEFAULT_BOARD_BBOX
    draw.rectangle([bx0, by0, bx1 - 1, by1 - 1], outline=(0, 128, 255), width=4)
    draw.text((bx0 + 6, by0 + 6), f"BOARD {bx1-bx0}x{by1-by0}",
              fill=(0, 80, 200), font=font, stroke_width=2, stroke_fill=(255, 255, 255))

    # SLOT_BBOX 红色
    sx0, sy0, sx1, sy1 = DEFAULT_SLOT_BBOX
    draw.rectangle([sx0, sy0, sx1 - 1, sy1 - 1], outline=(255, 40, 40), width=4)
    draw.text((sx0 + 6, sy0 + 6), f"SLOT {sx1-sx0}x{sy1-sy0}",
              fill=(200, 0, 0), font=font, stroke_width=2, stroke_fill=(255, 255, 255))

    # slot 里画 7 格虚线
    cell_w = (sx1 - sx0) / SLOT_CAPACITY
    for i in range(1, SLOT_CAPACITY):
        x = int(sx0 + i * cell_w)
        for y in range(sy0, sy1, 8):
            draw.line([x, y, x, min(y + 4, sy1)], fill=(255, 40, 40), width=2)
    for i in range(SLOT_CAPACITY):
        cx = int(sx0 + (i + 0.5) * cell_w)
        draw.text((cx - 6, sy1 - 28), f"{i}", fill=(200, 0, 0),
                  font=font, stroke_width=2, stroke_fill=(255, 255, 255))

    out = src.replace(".png", "_bbox.png").replace("test111/", "test111/_")
    dbg = cv2.cvtColor(__import__("numpy").array(pil), cv2.COLOR_RGB2BGR)
    cv2.imwrite(out, dbg)
    print(f"写出: {out}")


if __name__ == "__main__":
    for s in SRCS:
        draw_one(s)
