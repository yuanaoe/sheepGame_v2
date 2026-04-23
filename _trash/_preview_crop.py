"""预览抠图：在源图上画红框后保存，看框是否框中按钮。
用法: python _preview_crop.py <src> <x> <y> <w> <h> [out.png]
"""
import sys
import cv2
import numpy as np


def imread_u(p):
    return cv2.imdecode(np.fromfile(p, np.uint8), cv2.IMREAD_COLOR)


def imwrite_u(p, img):
    ok, buf = cv2.imencode(".png", img)
    with open(p, "wb") as f:
        f.write(buf.tobytes())


src, x, y, w, h = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
out = sys.argv[6] if len(sys.argv) > 6 else "_preview.png"
img = imread_u(src).copy()
cv2.rectangle(img, (x, y), (x + w, y + h), (0, 0, 255), 3)
imwrite_u(out, img)
print(f"→ {out}  (框 {x},{y},{w}x{h})")
