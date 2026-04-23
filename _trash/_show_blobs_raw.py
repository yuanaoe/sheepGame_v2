"""直接在原图 raw/test_004/step_050.png 上做 L2+ 黑团识别,
避开 _dbg_green.png 二值化把瓦片描边跟物品粘一起的问题.

流程:
  1) find_tile_bboxes -> L1 bboxes
  2) 构造 "物品像素" 掩码 = HSV 里非背景绿 且 (高饱和 S >= 80)
     - 高饱和 = 图标填色 (L1 亮面虽然亮但饱和度低, 瓦片描边饱和度低)
     - 所以留下的都是物品本身的色块
  3) 涂白 L1 bbox + UI
  4) 连通域, 过滤, 标注到原图
"""
import os
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, find_tile_bboxes, _get_font

SAT_MIN = 80
VAL_MAX = 240     # 非常亮的像素 (L1 纯白面) 排除
MIN_AREA = 180
MAX_AREA = 3500
MIN_WH = 12


def main(src="raw/test_004/step_050.png"):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    bright = [b for b in bright if b[2] <= 85 and b[3] <= 85]
    print(f"L1 count = {len(bright)}")

    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    green = (h >= 40) & (h <= 52) & (s > 80) & (v > 200)

    # "物品像素" = 非绿 且 饱和度足够 且 不过亮
    fg = (~green) & (s >= SAT_MIN) & (v < VAL_MAX)
    fg_mask = fg.astype(np.uint8)

    # UI 抹 0
    fg_mask[:int(H * 0.18), :] = 0
    fg_mask[int(H * 0.72):, :] = 0
    fg_mask[:, :int(W * 0.05)] = 0
    fg_mask[:, int(W * 0.95):] = 0

    # L1 bbox 抹 0 (带 pad)
    pad = 4
    for (x, y, w_, h_, _k) in bright:
        x0, y0 = max(0, x - pad), max(0, y - pad)
        x1, y1 = min(W, x + w_ + pad), min(H, y + h_ + pad)
        fg_mask[y0:y1, x0:x1] = 0

    # 闭运算填小孔, 开运算去小点
    kernel3 = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    fg_mask = cv2.morphologyEx(fg_mask, cv2.MORPH_CLOSE, kernel3, iterations=1)
    fg_mask = cv2.morphologyEx(fg_mask, cv2.MORPH_OPEN, kernel3, iterations=1)

    n_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(fg_mask, connectivity=8)
    kept = []
    for lbl in range(1, n_labels):
        x, y, w_, h_, area = stats[lbl]
        if area < MIN_AREA or area > MAX_AREA:
            continue
        if w_ < MIN_WH or h_ < MIN_WH:
            continue
        cx, cy = centroids[lbl]
        kept.append({
            "cx": int(round(cx)), "cy": int(round(cy)),
            "x": int(x), "y": int(y), "w": int(w_), "h": int(h_), "area": int(area)
        })

    kept.sort(key=lambda r: (r["cy"] // 20, r["cx"]))
    print(f"识别到非 L1 黑团数: {len(kept)}")
    for i, r in enumerate(kept):
        print(f"  #{i:02d}  bbox=({r['x']},{r['y']},{r['w']}x{r['h']})  cent=({r['cx']},{r['cy']})  area={r['area']}")

    # 可视化: 画在原图上
    pil = Image.fromarray(rgb)
    draw = ImageDraw.Draw(pil)
    font = _get_font(18)

    # L1 蓝框
    for (x, y, w_, h_, _k) in bright:
        draw.rectangle([x, y, x + w_, y + h_], outline=(50, 80, 220), width=2)

    palette = [
        (230, 25, 75), (60, 180, 75), (0, 130, 200), (245, 130, 48),
        (145, 30, 180), (70, 240, 240), (240, 50, 230), (210, 245, 60),
        (250, 190, 190), (0, 128, 128), (220, 190, 255), (170, 110, 40),
        (128, 0, 0), (170, 255, 195), (255, 215, 0), (255, 250, 200),
        (0, 0, 255), (255, 0, 255), (128, 128, 0), (0, 100, 0),
    ]
    for i, r in enumerate(kept):
        color = palette[i % len(palette)]
        dark = tuple(int(v * 0.5) for v in color)
        draw.rectangle([r["x"], r["y"], r["x"] + r["w"], r["y"] + r["h"]],
                       outline=color, width=3)
        draw.line([r["cx"] - 6, r["cy"], r["cx"] + 6, r["cy"]], fill=color, width=2)
        draw.line([r["cx"], r["cy"] - 6, r["cx"], r["cy"] + 6], fill=color, width=2)
        label = f"{i}"
        tx, ty = r["x"] + 2, r["y"] + 2
        try:
            l, t, rr, bb = draw.textbbox((tx, ty), label, font=font)
            draw.rectangle([l - 2, t - 2, rr + 2, bb + 2], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), label, fill=dark, font=font)

    out = "_blobs_raw_step_050.png"
    cv2.imwrite(out, cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR))
    img = cv2.imread(out)
    crop = img[int(H * 0.10):int(H * 0.72), int(W * 0.05):int(W * 0.98)]
    cv2.imwrite("_blobs_raw_step_050_crop.png", crop)
    # 也输出前景 mask 供对比
    cv2.imwrite("_blobs_raw_mask.png", (fg_mask * 255).astype(np.uint8))
    print(f"-> {out}")
    print(f"-> _blobs_raw_step_050_crop.png")
    print(f"-> _blobs_raw_mask.png (前景 mask)")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
