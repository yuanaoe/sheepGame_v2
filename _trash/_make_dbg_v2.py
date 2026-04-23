"""从 raw/test_004/step_050.png 生成一张跟 _dbg_green.png 同算法的二值图,
再对每个 L1 bbox 把内部填色块换成空心描边 (白菜风格).
不做别的.
"""
import os
import numpy as np
import cv2

from match_tile import _imread_u, find_tile_bboxes

V_THRESH = 200     # 原 _dbg_green.png: V < 200 判黑
EDGE_K = 3         # L1 内部 "填色 -> 描边" 的腐蚀核


def main(src="raw/test_004/step_050.png", out="_dbg_v2.png"):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    H, W = rgb.shape[:2]

    # 原算法: HSV 绿 -> 白, 其他按 V 二值
    green = (h >= 40) & (h <= 52) & (s > 80) & (v > 200)
    black = (~green) & (v < V_THRESH)       # 黑像素
    base = np.where(black, 0, 255).astype(np.uint8)

    # 对每个 L1 bbox: 内部 mask -> 只留轮廓 = mask XOR erode(mask)
    bright = find_tile_bboxes(rgb)
    bright = [b for b in bright if b[2] <= 85 and b[3] <= 85]
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (EDGE_K, EDGE_K))

    out_img = base.copy()
    for (x, y, w, ht, _k) in bright:
        x0, y0 = max(0, x), max(0, y)
        x1, y1 = min(W, x + w), min(H, y + ht)
        patch = base[y0:y1, x0:x1]
        m = (patch == 0).astype(np.uint8)         # 1 = 黑前景
        er = cv2.erode(m, kernel, iterations=1)
        edges = m & (1 - er)                      # 只留一圈描边
        new_patch = np.where(edges > 0, 0, 255).astype(np.uint8)
        out_img[y0:y1, x0:x1] = new_patch

    cv2.imwrite(out, out_img)
    print(f"-> {out}  (L1 count={len(bright)})")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
