"""步3: 只对 L1 瓦片 bbox 做处理,
把非黑像素全部改成白, 保留步 2 的加粗黑边.
"""
import os
import cv2
import numpy as np

from match_tile import _imread_u, find_tile_bboxes


def main(src="raw/test_004/step_050.png",
         step2="_step2_edges.png",
         out="_step3_l1_white.png"):
    bgr = cv2.imread(step2)
    H, W = bgr.shape[:2]

    # L1 bbox 从原图找
    raw_bgr = _imread_u(src)
    raw_rgb = cv2.cvtColor(raw_bgr, cv2.COLOR_BGR2RGB)
    boxes = find_tile_bboxes(raw_rgb)
    l1 = [b for b in boxes if b[2] < 90 and b[3] < 90]
    print(f"L1 瓦片数: {len(l1)}")

    # 判"黑": 三通道都很暗
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    is_black = gray < 64

    for (x, y, w, h, _k) in l1:
        x0, y0, x1, y1 = x, y, min(W, x + w), min(H, y + h)
        patch = bgr[y0:y1, x0:x1]
        patch_black = is_black[y0:y1, x0:x1]
        patch[~patch_black] = [255, 255, 255]

    cv2.imwrite(out, bgr)
    print(f"写出: {out}")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
