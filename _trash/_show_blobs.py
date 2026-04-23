"""在 _dbg_green.png 基础上:
  1) 把 L1 bbox 涂白 (把第一层物品全部去掉)
  2) 腐蚀切断瓦片之间的细描边, 让被遮挡物品的填色图标分离成独立连通域
  3) 把所有留下来的黑团识别出来, 画在图上供用户验证
"""
import os
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, find_tile_bboxes, _get_font

ICON = 70
ERODE_K = 7
MIN_AREA = 200          # 腐蚀后面积下限 (包含部分露出的小块)
MAX_AREA = 3500
MIN_WH = 14             # bbox 每边最短 (不再太严, 接受 1/4 露出)


def main(src="raw/test_004/step_050.png", dbg="_dbg_green.png"):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    bright = [b for b in bright if b[2] <= 85 and b[3] <= 85]
    print(f"L1 count = {len(bright)}")

    # 读 _dbg_green.png
    bw = cv2.imread(dbg, cv2.IMREAD_GRAYSCALE)

    # UI 抹白
    bw[:int(H * 0.18), :] = 255
    bw[int(H * 0.72):, :] = 255
    bw[:, :int(W * 0.05)] = 255
    bw[:, int(W * 0.95):] = 255

    # L1 bbox 涂白 (pad 4 px 保证吃掉描边)
    bw_no_l1 = bw.copy()
    pad = 4
    for (x, y, w, h, _k) in bright:
        x0, y0 = max(0, x - pad), max(0, y - pad)
        x1, y1 = min(W, x + w + pad), min(H, y + h + pad)
        bw_no_l1[y0:y1, x0:x1] = 255

    # 腐蚀
    black_mask = (bw_no_l1 < 128).astype(np.uint8)
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (ERODE_K, ERODE_K))
    eroded = cv2.erode(black_mask, kernel, iterations=1)

    # 连通域
    n_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(eroded, connectivity=8)
    kept = []
    for lbl in range(1, n_labels):
        x, y, w, h, area = stats[lbl]
        if area < MIN_AREA or area > MAX_AREA:
            continue
        if w < MIN_WH or h < MIN_WH:
            continue
        cx, cy = centroids[lbl]
        kept.append({"idx": lbl, "cx": int(round(cx)), "cy": int(round(cy)),
                     "x": int(x), "y": int(y), "w": int(w), "h": int(h), "area": int(area)})

    kept.sort(key=lambda r: (r["cy"] // 20, r["cx"]))
    print(f"识别到黑团数 (非 L1): {len(kept)}")
    for i, r in enumerate(kept):
        print(f"  #{i:02d}  bbox=({r['x']},{r['y']},{r['w']}x{r['h']})  centroid=({r['cx']},{r['cy']})  area={r['area']}")

    # 可视化: 用 _dbg_green.png 的"L1 已涂白"版本当底图 (3 通道)
    base = cv2.cvtColor(bw_no_l1, cv2.COLOR_GRAY2BGR)
    base_rgb = cv2.cvtColor(base, cv2.COLOR_BGR2RGB)
    pil = Image.fromarray(base_rgb)
    draw = ImageDraw.Draw(pil)
    font_big = _get_font(18)

    palette = [
        (230, 25, 75), (60, 180, 75), (0, 130, 200), (245, 130, 48),
        (145, 30, 180), (70, 240, 240), (240, 50, 230), (210, 245, 60),
        (250, 190, 190), (0, 128, 128), (220, 190, 255), (170, 110, 40),
        (128, 0, 0), (170, 255, 195), (255, 215, 0), (0, 0, 255),
        (255, 0, 255), (0, 255, 255), (128, 128, 0), (0, 100, 0),
    ]
    for i, r in enumerate(kept):
        color = palette[i % len(palette)]
        dark = tuple(int(v * 0.6) for v in color)
        # 画 bbox 和质心
        draw.rectangle([r["x"], r["y"], r["x"] + r["w"], r["y"] + r["h"]],
                       outline=color, width=3)
        # 中心十字
        draw.line([r["cx"] - 6, r["cy"], r["cx"] + 6, r["cy"]], fill=color, width=2)
        draw.line([r["cx"], r["cy"] - 6, r["cx"], r["cy"] + 6], fill=color, width=2)
        # 编号 (白底框)
        label = f"{i}"
        tx, ty = r["x"] + 2, r["y"] + 2
        try:
            l, t, rr, bb = draw.textbbox((tx, ty), label, font=font_big)
            draw.rectangle([l - 2, t - 2, rr + 2, bb + 2], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), label, fill=dark, font=font_big)

    out = "_blobs_step_050.png"
    cv2.imwrite(out, cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR))
    img = cv2.imread(out)
    crop = img[int(H * 0.10):int(H * 0.72), int(W * 0.05):int(W * 0.98)]
    cv2.imwrite("_blobs_step_050_crop.png", crop)
    print(f"-> {out}")
    print(f"-> _blobs_step_050_crop.png")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
