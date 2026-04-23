"""只标注第一层（顶层可见瓦片）。

当前复用 find_tile_bboxes（HSV 白卡检测），加索引标号便于点数。
如果有 bbox 尺寸异常（w 或 h > 85，疑似两张粘连），打印告警。

用法: python _detect_top.py raw/test_004/step_050.png [out.png]
"""
import os
import sys
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFont

from match_tile import _imread_u, find_tile_bboxes, _get_font


def main(src, out=None):
    out = out or "_top_" + os.path.basename(src)
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    # 按阅读顺序排序（先 y 后 x）
    bright.sort(key=lambda b: (b[1] // 20, b[0]))

    print(f"image {W}x{H}  first-layer tiles: {len(bright)}")
    anomalies = []
    for i, (x, y, w, h, _k) in enumerate(bright):
        flag = ""
        if w > 85 or h > 85:
            flag = "  <<< 疑似两张粘连"
            anomalies.append(i)
        print(f"  #{i:02d}  ({x:3d},{y:4d}) {w}x{h}{flag}")
    if anomalies:
        print(f"\n粘连候选 {len(anomalies)} 个: {anomalies}")

    pil = Image.fromarray(rgb)
    draw = ImageDraw.Draw(pil)
    font = _get_font(18)
    for i, (x, y, w, h, _k) in enumerate(bright):
        color = (220, 0, 0) if (w > 85 or h > 85) else (0, 200, 0)
        draw.rectangle([x, y, x + w, y + h], outline=color, width=3)
        tag = f"{i}"
        tx, ty = x + 4, y + 4
        try:
            l, t, r, b = draw.textbbox((tx, ty), tag, font=font)
            draw.rectangle([l - 2, t - 1, r + 2, b + 1], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), tag, fill=color, font=font)

    vis_bgr = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
    ok, buf = cv2.imencode(".png", vis_bgr)
    with open(out, "wb") as f:
        f.write(buf.tobytes())
    print(f"-> {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
