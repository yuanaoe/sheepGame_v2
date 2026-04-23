"""在 _reverse2 最好规则基础上, 加 morphological CLOSE 试图填掉 UI 里白字洞.
"""
import os
import numpy as np
import cv2

from match_tile import _imread_u


def main():
    bgr = _imread_u("raw/test_004/step_050.png")
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]

    truth = (cv2.imread("_dbg_green.png", cv2.IMREAD_GRAYSCALE) < 128).astype(np.uint8)

    green = (h >= 40) & (h <= 52) & (s > 80) & (v > 200)
    cream = (s < 80) & (v > 140)
    white = green | cream
    black0 = (~white).astype(np.uint8)

    best = {"k": 0, "iou": 0, "xor": 1.0}
    for k in (0, 3, 5, 7, 9, 11, 13, 15, 17, 21, 25):
        if k == 0:
            b = black0
        else:
            kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (k, k))
            b = cv2.morphologyEx(black0, cv2.MORPH_CLOSE, kernel)
        inter = int((b & truth).sum()); union = int((b | truth).sum())
        xor = int((b ^ truth).sum())
        iou = inter / union if union else 0
        print(f"  CLOSE k={k:2d}  pred_black={100*b.mean():.2f}%  "
              f"xor={100*xor/b.size:.2f}%  iou={iou:.3f}")
        if iou > best["iou"]:
            best = {"k": k, "iou": iou, "xor": 100*xor/b.size}

    print(f"\nBEST: k={best['k']}  iou={best['iou']:.3f}  xor={best['xor']:.2f}%")

    # 写出 best
    if best["k"] == 0:
        b = black0
    else:
        kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (best["k"], best["k"]))
        b = cv2.morphologyEx(black0, cv2.MORPH_CLOSE, kernel)
    out = np.where(b, 0, 255).astype(np.uint8)
    cv2.imwrite(f"_rev3_k{best['k']}.png", out)
    print(f"写出: _rev3_k{best['k']}.png")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
