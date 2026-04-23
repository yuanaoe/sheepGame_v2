"""纯 YOLO + 几何判定 L1. 不依赖 HSV 连通域 / find_tile_bboxes.

流程:
  1. SheepDetector.detect(img)  → YOLO hits (含 L1/L2/L3...)
  2. nms_ghost(hits)  → 去同一真卡的重复检出 (幽灵)
  3. 对每张卡调 is_clickable(c, all)  → 判 L1/non-L1
     规则: 不存在 o 满足 "c.y0+15 <= o.y0 <= c.y0+85 且 x 重叠>=50%"
  4. 可视化: L1 绿框 + 类名, 非L1 红框半透明 (被压), 幽灵黄虚圈
  5. 输出两张图 (去幽灵前 _raw / 去幽灵后 _nms) 到源图同目录

用法: python test111/_step6_yolo_l1_only.py [src_png]
默认 src = raw/test_000/step_032.png
"""
import os
import sys
from pathlib import Path

import cv2
import numpy as np


_PR = Path(__file__).resolve().parents[1]
os.chdir(_PR)
sys.path.insert(0, str(_PR))

from games.sheep.detect import SheepDetector  # noqa: E402
from games.sheep.strategy import is_clickable  # noqa: E402
from sheep_core.image_utils import imread_u  # noqa: E402


IOU_THRESH = 0.3          # 比 YOLO 默认 0.45 更严, 抓偏移 20 px 的幽灵
CENTER_DIST_PX = 30       # 中心距离 < 卡宽 76 的 ~40% 视为同一张


def _iou(a, b):
    ax0, ay0, ax1, ay1 = a
    bx0, by0, bx1, by1 = b
    ix0, iy0 = max(ax0, bx0), max(ay0, by0)
    ix1, iy1 = min(ax1, bx1), min(ay1, by1)
    iw, ih = max(0, ix1 - ix0), max(0, iy1 - iy0)
    inter = iw * ih
    if inter == 0:
        return 0.0
    a_area = max(0, ax1 - ax0) * max(0, ay1 - ay0)
    b_area = max(0, bx1 - bx0) * max(0, by1 - by0)
    return inter / float(a_area + b_area - inter)


def _cdist(a, b):
    ax0, ay0, ax1, ay1 = a
    bx0, by0, bx1, by1 = b
    acx, acy = (ax0 + ax1) / 2, (ay0 + ay1) / 2
    bcx, bcy = (bx0 + bx1) / 2, (by0 + by1) / 2
    return ((acx - bcx) ** 2 + (acy - bcy) ** 2) ** 0.5


def nms_ghost(hits, iou_thresh=IOU_THRESH, center_dist_px=CENTER_DIST_PX):
    """按 conf 降序遍历, 与已 kept 的若 IoU>阈 或 中心距离<阈 → 幽灵.
    返回 (kept, ghosts).
    """
    ranked = sorted(hits, key=lambda h: -h["conf"])
    kept, ghosts = [], []
    for h in ranked:
        is_g = False
        for k in kept:
            if _iou(h["bbox"], k["bbox"]) > iou_thresh:
                is_g = True
                break
            if _cdist(h["bbox"], k["bbox"]) < center_dist_px:
                is_g = True
                break
        if is_g:
            ghosts.append(h)
        else:
            kept.append(h)
    return kept, ghosts


def draw_result(img, l1, non, ghosts, title):
    vis = img.copy()
    # 非 L1 蒙版 (红半透明)
    overlay = vis.copy()
    for h in non:
        x0, y0, x1, y1 = h["bbox"]
        cv2.rectangle(overlay, (x0, y0), (x1, y1), (60, 60, 220), -1)
    vis = cv2.addWeighted(overlay, 0.35, vis, 0.65, 0)
    for h in non:
        x0, y0, x1, y1 = h["bbox"]
        cv2.rectangle(vis, (x0, y0), (x1, y1), (60, 60, 220), 1)
    # L1 绿粗框 + 类名
    for h in l1:
        x0, y0, x1, y1 = h["bbox"]
        cv2.rectangle(vis, (x0, y0), (x1, y1), (0, 220, 0), 2)
        label = f"{h['name']} {h['conf']:.2f}"
        (tw, th), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX,
                                      0.4, 1)
        cv2.rectangle(vis, (x0, y0 - th - 4), (x0 + tw + 4, y0),
                      (0, 220, 0), -1)
        cv2.putText(vis, label, (x0 + 2, y0 - 2),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 255, 255),
                    1, cv2.LINE_AA)
    # 幽灵: 黄色虚线圈 (位置提示不覆盖 L1/non-L1 颜色)
    for h in ghosts:
        x0, y0, x1, y1 = h["bbox"]
        cx = (x0 + x1) // 2
        cy = (y0 + y1) // 2
        cv2.circle(vis, (cx, cy), 8, (0, 255, 255), 2)
    # 标题
    cv2.rectangle(vis, (0, 0), (vis.shape[1], 28), (0, 0, 0), -1)
    cv2.putText(vis, title, (8, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.5,
                (0, 255, 255), 1, cv2.LINE_AA)
    return vis


def main(src):
    src_path = Path(src)
    out_dir = src_path.parent
    stem = src_path.stem

    img = imread_u(src)
    if img is None:
        raise FileNotFoundError(src)

    det = SheepDetector()
    raw_hits = det.detect(img)
    print(f"YOLO raw hits: {len(raw_hits)}")

    # -------- (a) 不去幽灵, 直接几何 L1 --------
    for h in raw_hits:
        h["is_l1"] = is_clickable(h, raw_hits)
    l1_a = [h for h in raw_hits if h["is_l1"]]
    non_a = [h for h in raw_hits if not h["is_l1"]]
    print(f"[raw]  L1 = {len(l1_a)}  non-L1 = {len(non_a)}")

    title_a = (f"raw (no NMS)   hits={len(raw_hits)}  "
               f"L1={len(l1_a)}  non-L1={len(non_a)}")
    vis_a = draw_result(img, l1_a, non_a, ghosts=[], title=title_a)
    out_a = out_dir / f"_yolo_l1_only_{stem}_raw.png"
    cv2.imwrite(str(out_a), vis_a)

    # -------- (b) 先去幽灵再几何 L1 --------
    kept, ghosts = nms_ghost(raw_hits)
    print(f"  nms_ghost kept={len(kept)}  ghosts={len(ghosts)}")
    for h in kept:
        h["is_l1"] = is_clickable(h, kept)
    l1_b = [h for h in kept if h["is_l1"]]
    non_b = [h for h in kept if not h["is_l1"]]
    print(f"[nms]  L1 = {len(l1_b)}  non-L1 = {len(non_b)}")

    title_b = (f"after NMS (iou>{IOU_THRESH} or cdist<{CENTER_DIST_PX})  "
               f"kept={len(kept)} ghosts={len(ghosts)}  "
               f"L1={len(l1_b)}  non-L1={len(non_b)}")
    vis_b = draw_result(img, l1_b, non_b, ghosts=ghosts, title=title_b)
    out_b = out_dir / f"_yolo_l1_only_{stem}_nms.png"
    cv2.imwrite(str(out_b), vis_b)

    print(f"saved -> {out_a}")
    print(f"saved -> {out_b}")


if __name__ == "__main__":
    src = sys.argv[1] if len(sys.argv) > 1 else "raw/test_000/step_032.png"
    main(src)
