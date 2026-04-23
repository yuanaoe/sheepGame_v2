"""诊断: test_001/step_000.png 为什么 find_tile_bboxes 返 0."""
import os, sys
from pathlib import Path
import cv2
import numpy as np

_PR = Path(__file__).resolve().parents[1]
os.chdir(_PR); sys.path.insert(0, str(_PR))
from sheep_core.image_utils import imread_u

img = imread_u("raw/test_001/step_000.png")
H, W = img.shape[:2]
print(f"img {W}x{H}")
rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)

mask = cv2.inRange(hsv, (0, 0, 200), (180, 70, 255))
y0, y1 = int(H*0.12), int(H*0.95)
mask_roi = mask.copy()
mask_roi[:y0] = 0; mask_roi[y1:] = 0

num, _, stats, _ = cv2.connectedComponentsWithStats(mask_roi, connectivity=8)
print(f"connected components in ROI: {num-1}")
cand = []
for i in range(1, num):
    x, y, w, h, area = stats[i]
    cand.append((x, y, w, h, int(area)))
cand.sort(key=lambda b: -b[4])
for (x,y,w,h,a) in cand[:25]:
    ar = w/float(h) if h else 0
    ok_w = 55 <= w <= 160
    ok_h = 60 <= h <= 180
    ok_ar = 0.55 <= ar <= 1.2
    print(f"  bbox=({x},{y}) {w}x{h} area={a} ar={ar:.2f} "
          f"w_ok={ok_w} h_ok={ok_h} ar_ok={ok_ar}")

# 也看看一张卡中心的 HSV 是多少 (用户说 9 格, 左上那张大概在 x≈200, y≈415)
samples = [(200, 415), (285, 415), (370, 415),
           (200, 530), (285, 530), (370, 530)]
for (px, py) in samples:
    h_, s_, v_ = hsv[py, px]
    print(f"  sample ({px},{py}) HSV=({h_},{s_},{v_})")

# 保存 mask_roi 看一下
vis = img.copy()
vis[mask_roi == 0] = (vis[mask_roi == 0] * 0.3).astype(np.uint8)
cv2.imwrite("_dbg_l1_mask_t001_000.png", vis)
print("saved -> _dbg_l1_mask_t001_000.png")
