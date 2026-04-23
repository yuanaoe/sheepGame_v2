"""步2: 在步1 (背景白) 基础上, 找所有边缘并描出 (不加粗).
"""
import os
import cv2
import numpy as np


def main(step1="_step1_bg_white.png", out="_step2_edges.png"):
    bgr = cv2.imread(step1)
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)

    # Canny 边缘 (不加粗)
    edges = cv2.Canny(gray, 50, 150)

    # 边缘处画黑, 其它保留步 1
    result = bgr.copy()
    result[edges > 0] = [0, 0, 0]

    cv2.imwrite(out, result)
    print(f"边缘像素: {int((edges > 0).sum())}")
    print(f"写出: {out}")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
