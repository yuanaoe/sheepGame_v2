"""把 FN (truth 黑 但 V 值 bright) 像素画出来, 看空间分布.
如果集中在 UI 带, 就说明原算法是 "V 阈值 + UI 矩形填黑".
"""
import os
import numpy as np
import cv2

from match_tile import _imread_u


def main():
    bgr = _imread_u("raw/test_004/step_050.png")
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    v = hsv[..., 2]
    H, W = v.shape

    truth = (cv2.imread("_dbg_green.png", cv2.IMREAD_GRAYSCALE) < 128).astype(np.uint8)

    # FN = truth 黑 但 V 很高 (V >= 200)
    fn = (truth == 1) & (v >= 200)
    print(f"FN (truth=黑, V>=200) = {int(fn.sum())} pixels ({100*fn.mean():.2f}%)")

    # 按 y 方向的行密度, 看集中在哪些 y 区间
    row_density = fn.sum(axis=1) / W
    # 找密度 > 30% 的行区间
    hot_rows = np.where(row_density > 0.3)[0]
    if len(hot_rows):
        print(f"FN 密集行 (>30%): y∈[{hot_rows.min()}, {hot_rows.max()}]")
        # 找连续段
        gaps = np.where(np.diff(hot_rows) > 5)[0]
        seg_start = 0
        segs = []
        for g in gaps:
            segs.append((hot_rows[seg_start], hot_rows[g]))
            seg_start = g + 1
        segs.append((hot_rows[seg_start], hot_rows[-1]))
        print("连续段:")
        for a, b in segs:
            frac_a = a / H
            frac_b = b / H
            print(f"  y=[{a:4d}, {b:4d}]  (frac=[{frac_a:.3f}, {frac_b:.3f}])")

    # 同样按 x 方向
    col_density = fn.sum(axis=0) / H
    hot_cols = np.where(col_density > 0.3)[0]
    if len(hot_cols):
        print(f"FN 密集列 (>30%): x∈[{hot_cols.min()}, {hot_cols.max()}]")

    # 把 FN 渲染成红色叠回原图, 看得见
    overlay = rgb.copy()
    overlay[fn] = [255, 0, 0]
    cv2.imwrite("_fn_overlay.png", cv2.cvtColor(overlay, cv2.COLOR_RGB2BGR))
    print("写出: _fn_overlay.png")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
