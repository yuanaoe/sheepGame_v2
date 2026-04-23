"""只做瓦片检测（不做匹配），把所有 70x70 瓦片框起来。

路线:
  1) 绿色板面 mask: HSV hue~45 ± 10, S>50, V>150
  2) tile_px = 非绿 & 在板面带内
  3) 从 find_tile_bboxes 推网格原点 (x0, y0, pitch=37)
  4) 枚举所有网格点, 70x70 候选框, 非绿像素占比 >= 阈值 → 保留
  5) 可视化: 亮层粗绿, dim 细橙

用法: python _detect_tiles.py raw/test_004/step_050.png [out.png]
"""
import os
import sys
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, find_tile_bboxes


ICON = 70
PITCH = 37
FRAC_THRESH = 0.70        # 70x70 框内非绿像素占比阈值
BOARD_Y = (0.15, 0.70)    # 板面 y 带 (排除顶部 UI 和底部按钮栏)
BOARD_X = (0.08, 0.95)


def green_mask(rgb):
    # 板面真身 HSV(45, 115, 254); 亮卡奶油底 HSV(~36, ~50, 255)
    # 收紧 hue 到 40-52, S >= 80 以避开奶油色
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    return cv2.inRange(hsv, (40, 80, 150), (52, 200, 255))


def infer_grid_origin(bright_boxes, pitch=PITCH):
    xs = [b[0] for b in bright_boxes]
    ys = [b[1] for b in bright_boxes]
    x0 = int(np.bincount([x % pitch for x in xs]).argmax())
    y0 = int(np.bincount([y % pitch for y in ys]).argmax())
    return x0, y0


def main(src, out=None):
    out = out or "_detect_" + os.path.basename(src)
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    # 绿色背景 -> 瓦片像素 mask
    green = green_mask(rgb)
    tile_px = (green == 0).astype(np.uint8)
    # 限制到板面带
    py0, py1 = int(H * BOARD_Y[0]), int(H * BOARD_Y[1])
    px0, px1 = int(W * BOARD_X[0]), int(W * BOARD_X[1])
    band = np.zeros_like(tile_px)
    band[py0:py1, px0:px1] = 1
    tile_px = tile_px * band

    bright = find_tile_bboxes(rgb)
    x0, y0 = infer_grid_origin(bright)
    print(f"image {W}x{H}  bright {len(bright)}  "
          f"grid origin=({x0},{y0}) pitch={PITCH}")

    dets = []
    y = y0
    while y + ICON < py1:
        if y >= py0:
            x = x0
            while x + ICON < px1:
                if x >= px0:
                    frac = float(tile_px[y:y+ICON, x:x+ICON].mean())
                    if frac >= FRAC_THRESH:
                        dets.append((x, y, frac))
                x += PITCH
        y += PITCH
    print(f"grid candidates (frac >= {FRAC_THRESH}): {len(dets)}")

    # 画
    pil = Image.fromarray(rgb)
    draw = ImageDraw.Draw(pil)
    for (x, y, w, h, _k) in bright:
        draw.rectangle([x, y, x + w, y + h], outline=(0, 220, 0), width=2)
    for i, (x, y, frac) in enumerate(dets):
        draw.rectangle([x, y, x + ICON, y + ICON],
                       outline=(255, 60, 0), width=2)
        # 小圆点标中心, 便于数
        cx, cy = x + ICON // 2, y + ICON // 2
        draw.ellipse([cx - 3, cy - 3, cx + 3, cy + 3], fill=(255, 60, 0))
    vis_bgr = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
    ok, buf = cv2.imencode(".png", vis_bgr)
    with open(out, "wb") as f:
        f.write(buf.tobytes())
    print(f"-> {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
