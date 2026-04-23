"""逐步可视化 find_tile_bboxes 管线, 每一步一张图, 输出到源图同目录.

参考 games/sheep/tiles.py:80-111 (find_tile_bboxes).
步骤:
  s1  HSV 的 V 通道 (灰度)
  s2  HSV inRange((0,0,200),(180,70,255)) 得到的"白底 mask"
  s3  把上下 y 边带 (顶 12%, 底 5%) 置 0 后的 mask
  s4  所有连通域 bbox (不含背景 label=0), 按面积排序后标在原图上, 每个框旁标 wxh
  s5  套尺寸 + 宽高比过滤 (w∈[55,160], h∈[60,180], ar∈[0.55,1.2]) 后剩下的框

用法: python test111/_step5_l1_pipeline_trace.py raw/test_001/step_000.png
"""
import os
import sys
from pathlib import Path

import cv2
import numpy as np


_PR = Path(__file__).resolve().parents[1]
os.chdir(_PR)
sys.path.insert(0, str(_PR))

from sheep_core.image_utils import imread_u  # noqa: E402


# find_tile_bboxes 的默认参数 (和 tiles.py 同步)
W_RANGE = (55, 160)
H_RANGE = (60, 180)
AR_RANGE = (0.55, 1.2)
TOP_FRAC = 0.17   # 裁顶 17%
BOT_FRAC = 0.90   # 裁底 10% (BOT_FRAC = 1 - 0.10)


def to_bgr_gray(g):
    """单通道 uint8 → BGR 便于写 PNG."""
    return cv2.cvtColor(g, cv2.COLOR_GRAY2BGR)


def draw_box(canvas, x, y, w, h, color, label=None, thick=2):
    cv2.rectangle(canvas, (x, y), (x + w, y + h), color, thick)
    if label:
        cv2.putText(canvas, label, (x + 2, max(0, y - 3)),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.4, color, 1, cv2.LINE_AA)


def main(src):
    src_path = Path(src)
    out_dir = src_path.parent
    stem = src_path.stem

    img = imread_u(src)
    if img is None:
        raise FileNotFoundError(src)
    H, W = img.shape[:2]
    rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)

    # ── s1: V 通道 ───────────────────────────────────────────
    V = hsv[:, :, 2]
    s1 = to_bgr_gray(V)
    cv2.putText(s1, "s1: HSV V channel",
                (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 255), 2)
    p1 = out_dir / f"_l1_s1_V_{stem}.png"
    cv2.imwrite(str(p1), s1)

    # ── s2: inRange mask (未裁 ROI) ────────────────────────
    mask = cv2.inRange(hsv, (0, 0, 200), (180, 70, 255))
    s2 = to_bgr_gray(mask)
    cv2.putText(s2, "s2: inRange((0,0,200)-(180,70,255))  "
                    f"white pix = {int((mask > 0).sum())}",
                (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 255), 2)
    p2 = out_dir / f"_l1_s2_mask_{stem}.png"
    cv2.imwrite(str(p2), s2)

    # ── s3: ROI 裁剪 (顶 12%, 底 5%) ─────────────────────────
    y_top = int(H * TOP_FRAC)
    y_bot = int(H * BOT_FRAC)
    mask_roi = mask.copy()
    mask_roi[:y_top, :] = 0
    mask_roi[y_bot:, :] = 0
    s3 = to_bgr_gray(mask_roi)
    cv2.line(s3, (0, y_top), (W, y_top), (0, 255, 255), 2)
    cv2.line(s3, (0, y_bot), (W, y_bot), (0, 255, 255), 2)
    cv2.putText(s3, f"s3: ROI y=[{y_top},{y_bot}]  "
                    f"white pix = {int((mask_roi > 0).sum())}",
                (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 255), 2)
    p3 = out_dir / f"_l1_s3_mask_roi_{stem}.png"
    cv2.imwrite(str(p3), s3)

    # ── s4: 所有连通域 bbox (含背景 0 排除) ─────────────────
    num, _, stats, _ = cv2.connectedComponentsWithStats(mask_roi, connectivity=8)
    ccs = []
    for i in range(1, num):
        x, y, w, h, a = stats[i]
        ccs.append((int(x), int(y), int(w), int(h), int(a)))
    ccs.sort(key=lambda b: -b[4])   # 大面积先画

    s4 = img.copy()
    # 灰色淡化底图让 bbox 更显眼
    s4 = (s4.astype(np.float32) * 0.55).astype(np.uint8)
    for (x, y, w, h, a) in ccs:
        ar = w / float(h) if h else 0
        ok = (W_RANGE[0] <= w <= W_RANGE[1] and
              H_RANGE[0] <= h <= H_RANGE[1] and
              AR_RANGE[0] <= ar <= AR_RANGE[1])
        color = (0, 220, 0) if ok else (70, 70, 220)  # 绿=过, 红=不过
        draw_box(s4, x, y, w, h, color, label=f"{w}x{h}")
    cv2.putText(s4, f"s4: connectedComponents count = {len(ccs)}  "
                    f"(green=will pass, red=filtered)",
                (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 255), 2)
    p4 = out_dir / f"_l1_s4_cc_all_{stem}.png"
    cv2.imwrite(str(p4), s4)

    # ── s5: 尺寸 + 宽高比过滤后剩下的 ───────────────────────
    kept = []
    for (x, y, w, h, a) in ccs:
        ar = w / float(h) if h else 0
        if not (W_RANGE[0] <= w <= W_RANGE[1]):
            continue
        if not (H_RANGE[0] <= h <= H_RANGE[1]):
            continue
        if not (AR_RANGE[0] <= ar <= AR_RANGE[1]):
            continue
        kept.append((x, y, w, h, a))

    s5 = img.copy()
    for (x, y, w, h, a) in kept:
        draw_box(s5, x, y, w, h, (0, 220, 0),
                 label=f"{w}x{h}", thick=2)
    cv2.putText(s5, f"s5: after w/h/ar filter = {len(kept)}  "
                    f"(rules: w {W_RANGE}, h {H_RANGE}, ar {AR_RANGE})",
                (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 255, 255), 2)
    p5 = out_dir / f"_l1_s5_kept_{stem}.png"
    cv2.imwrite(str(p5), s5)

    print(f"saved 5 step images to {out_dir}:")
    for p in (p1, p2, p3, p4, p5):
        print(f"  {p.name}")


if __name__ == "__main__":
    src = sys.argv[1] if len(sys.argv) > 1 else "raw/test_001/step_000.png"
    main(src)
