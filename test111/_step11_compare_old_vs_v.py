"""老办法 (HSV 连通域) vs 新办法 (YOLO+V 阈值) 对比.

3 张并排: HSV(35) / v>=230(32) / v>=240(22)  on step_032
"""
import os, sys
from pathlib import Path

import cv2
import numpy as np

_PR = Path(__file__).resolve().parents[1]
os.chdir(_PR); sys.path.insert(0, str(_PR))

from games.sheep.detect import SheepDetector  # noqa: E402
from games.sheep.tiles import find_tile_bboxes  # noqa: E402
from sheep_core.image_utils import imread_u   # noqa: E402
from test111._step9_brightness_ref import sample_white_v_bbox  # noqa: E402


def draw_panel(img, l1_rects, non_rects, title):
    """l1_rects / non_rects 都是 (x0,y0,x1,y1). 绿 = L1, 红半透明 = 非."""
    vis = img.copy()
    overlay = vis.copy()
    for r in non_rects:
        x0, y0, x1, y1 = r
        cv2.rectangle(overlay, (x0, y0), (x1, y1), (60, 60, 220), -1)
    vis = cv2.addWeighted(overlay, 0.35, vis, 0.65, 0)
    for r in non_rects:
        x0, y0, x1, y1 = r
        cv2.rectangle(vis, (x0, y0), (x1, y1), (60, 60, 220), 1)
    for r in l1_rects:
        x0, y0, x1, y1 = r
        cv2.rectangle(vis, (x0, y0), (x1, y1), (0, 220, 0), 2)
    cv2.rectangle(vis, (0, 0), (vis.shape[1], 32), (0, 0, 0), -1)
    cv2.putText(vis, title, (8, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.6,
                (0, 255, 255), 1, cv2.LINE_AA)
    return vis


def main(src="raw/test_000/step_032.png"):
    img = imread_u(src)
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

    # --- 老办法: HSV 连通域 ---
    hsv_boxes = find_tile_bboxes(img_rgb)
    old_l1 = [(x, y, x + w, y + h) for (x, y, w, h, _) in hsv_boxes]
    # HSV 法不给"非 L1", 直接空, 它本来就只认 L1
    panel_old = draw_panel(img, old_l1, [],
                           f"OLD  HSV connected-components   L1={len(old_l1)}")

    # --- 新办法: YOLO + V 阈值 ---
    det = SheepDetector()
    hits = det.detect(img)
    for h in hits:
        h["v"] = sample_white_v_bbox(img_rgb, h["bbox"])

    for thr in (230, 240):
        l1 = [h["bbox"] for h in hits if h["v"] >= thr]
        non = [h["bbox"] for h in hits if h["v"] < thr]
        panel = draw_panel(img, l1, non,
                           f"NEW  YOLO + v>={thr}   L1={len(l1)}/{len(hits)}")
        # 横向与 old 拼
        if thr == 230:
            panel_230 = panel
        else:
            panel_240 = panel

    # 3 列拼接
    grid = np.hstack([panel_old, panel_230, panel_240])
    cv2.line(grid, (img.shape[1], 0), (img.shape[1], grid.shape[0]),
             (255, 255, 0), 2)
    cv2.line(grid, (img.shape[1] * 2, 0),
             (img.shape[1] * 2, grid.shape[0]), (255, 255, 0), 2)

    stem = Path(src).stem
    out = Path(src).parent / f"_l1_compare_{stem}.png"
    cv2.imwrite(str(out), grid)
    small = cv2.resize(grid, None, fx=0.55, fy=0.55,
                       interpolation=cv2.INTER_AREA)
    out_s = Path(src).parent / f"_l1_compare_{stem}_small.png"
    cv2.imwrite(str(out_s), small)
    print(f"saved -> {out}   ({grid.shape[1]}x{grid.shape[0]})")
    print(f"saved -> {out_s}  ({small.shape[1]}x{small.shape[0]})")
    print(f"\n对比数字:")
    print(f"  老 HSV 连通域 L1 = {len(old_l1)}")
    print(f"  新 YOLO+v>=230 L1 = {sum(1 for h in hits if h['v']>=230)}")
    print(f"  新 YOLO+v>=240 L1 = {sum(1 for h in hits if h['v']>=240)}")


if __name__ == "__main__":
    import sys as _sys
    _src = _sys.argv[1] if len(_sys.argv) > 1 else "raw/test_000/step_032.png"
    main(_src)
