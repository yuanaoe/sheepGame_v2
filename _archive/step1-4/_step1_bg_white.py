"""步1: 只把背景色(板面绿)变白, 其它像素原样保留.
"""
import os
import cv2
import numpy as np

from match_tile import _imread_u


def main(src="raw/test_004/step_050.png", out="_step1_bg_white.png"):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]

    green = (h >= 40) & (h <= 52) & (s > 80) & (v > 200)

    result = rgb.copy()
    result[green] = [255, 255, 255]

    cv2.imwrite(out, cv2.cvtColor(result, cv2.COLOR_RGB2BGR))
    print(f"绿色像素: {int(green.sum())} ({100*green.mean():.2f}%)")
    print(f"写出: {out}")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
