"""步4: 在步3 基础上, 标注每个 L1 瓦片 bbox 的中心点.
红十字 + 红圆点, 顺便编号.
"""
import os
import cv2
import numpy as np
from PIL import Image, ImageDraw

from match_tile import _imread_u, find_tile_bboxes, _get_font


def main(src="raw/test_004/step_050.png",
         step3="_step3_l1_white.png",
         out="_step4_l1_centers.png"):
    bgr = cv2.imread(step3)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    raw_bgr = _imread_u(src)
    raw_rgb = cv2.cvtColor(raw_bgr, cv2.COLOR_BGR2RGB)
    boxes = find_tile_bboxes(raw_rgb)
    l1 = [b for b in boxes if b[2] < 90 and b[3] < 90]
    print(f"L1 瓦片数: {len(l1)}")

    pil = Image.fromarray(rgb)
    draw = ImageDraw.Draw(pil)
    font = _get_font(14)

    for i, (x, y, w, h, _k) in enumerate(l1):
        cx, cy = x + w // 2, y + h // 2
        # 红十字
        draw.line([cx - 8, cy, cx + 8, cy], fill=(230, 20, 20), width=2)
        draw.line([cx, cy - 8, cx, cy + 8], fill=(230, 20, 20), width=2)
        # 红圆心
        draw.ellipse([cx - 3, cy - 3, cx + 3, cy + 3], fill=(230, 20, 20))
        # 编号 (白底红字)
        label = f"{i}"
        tx, ty = cx + 6, cy - 16
        try:
            l, t, r, b = draw.textbbox((tx, ty), label, font=font)
            draw.rectangle([l - 1, t - 1, r + 1, b + 1], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), label, fill=(230, 20, 20), font=font)
        print(f"  #{i:02d}  bbox=({x},{y}) {w}x{h}  center=({cx},{cy})")

    cv2.imwrite(out, cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR))
    print(f"写出: {out}")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
