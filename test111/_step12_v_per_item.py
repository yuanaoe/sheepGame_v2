"""按物品 V 阈值判 L1, 同时以 HSV 为 ground truth 对比.

阈值 = V_ref[name] - DELTA_MAX (= 白花椰菜 225, 其他 239 左右)
以 HSV 连通域 (扣除槽区) 为基准.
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
from test111._step9_brightness_ref import (   # noqa: E402
    build_v_ref, sample_white_v_bbox,
)


DELTA_MAX = 15   # v >= V_ref[name] - DELTA_MAX → L1
SLOT_Y_MIN = 1100   # HSV bbox y >= 这就是槽区, 从方阵 L1 里扣除


def thresh_for(v_ref, name):
    return v_ref.get(name, 240) - DELTA_MAX


def render(img, hits, l1_mask_fn, title):
    vis = img.copy()
    overlay = vis.copy()
    for h in hits:
        if not l1_mask_fn(h):
            x0, y0, x1, y1 = h["bbox"]
            cv2.rectangle(overlay, (x0, y0), (x1, y1), (60, 60, 220), -1)
    vis = cv2.addWeighted(overlay, 0.35, vis, 0.65, 0)
    for h in hits:
        x0, y0, x1, y1 = h["bbox"]
        is_l1 = l1_mask_fn(h)
        col = (0, 220, 0) if is_l1 else (60, 60, 220)
        cv2.rectangle(vis, (x0, y0), (x1, y1), col, 2 if is_l1 else 1)
        label = f"{int(h['v'])}"
        (tw, th), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX,
                                      0.42, 2)
        tx = x0 + (x1 - x0 - tw) // 2
        ty = y0 + (y1 - y0 + th) // 2
        cv2.putText(vis, label, (tx, ty),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.42, (0, 0, 0), 3, cv2.LINE_AA)
        cv2.putText(vis, label, (tx, ty),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.42, col, 1, cv2.LINE_AA)
    n = sum(1 for h in hits if l1_mask_fn(h))
    cv2.rectangle(vis, (0, 0), (vis.shape[1], 32), (0, 0, 0), -1)
    cv2.putText(vis, f"{title}   L1={n}/{len(hits)}",
                (8, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.55,
                (0, 255, 255), 1, cv2.LINE_AA)
    return vis


def draw_hsv_panel(img, boxes, title):
    """HSV 老法的独立可视化 (非 YOLO hit 结构)."""
    vis = img.copy()
    for (x, y, w, h, _) in boxes:
        cv2.rectangle(vis, (x, y), (x + w, y + h), (0, 220, 0), 2)
    cv2.rectangle(vis, (0, 0), (vis.shape[1], 32), (0, 0, 0), -1)
    cv2.putText(vis, f"{title}   L1={len(boxes)}",
                (8, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.55,
                (0, 255, 255), 1, cv2.LINE_AA)
    return vis


def run(src, det, v_ref):
    img = imread_u(src)
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

    # 1. HSV 老法 (ground truth, 扣除槽区)
    hsv_all = find_tile_bboxes(img_rgb)
    hsv_board = [b for b in hsv_all if b[1] < SLOT_Y_MIN]
    hsv_slot_n = len(hsv_all) - len(hsv_board)

    # 2. YOLO + 按物品 V 阈值
    hits = det.detect(img)
    for h in hits:
        h["v"] = sample_white_v_bbox(img_rgb, h["bbox"])
        h["thresh"] = thresh_for(v_ref, h["name"])
        h["is_l1"] = h["v"] >= h["thresh"]

    print(f"\n--- {src} ---")
    print(f"  HSV all={len(hsv_all)}  board={len(hsv_board)}  slot={hsv_slot_n}")
    print(f"  YOLO hits={len(hits)}  按物品 V 阈值 L1={sum(h['is_l1'] for h in hits)}")

    # 找按物品阈值 vs HSV 基准的差异
    ref_cs = [(b[0] + b[2] // 2, b[1] + b[3] // 2) for b in hsv_board]
    yolo_l1 = [h for h in hits if h["is_l1"]]
    yolo_l1_cs = [((h["bbox"][0] + h["bbox"][2]) // 2,
                   (h["bbox"][1] + h["bbox"][3]) // 2) for h in yolo_l1]

    # HSV 有但 YOLO-L1 没
    missing = []
    for (cx, cy) in ref_cs:
        if not yolo_l1_cs:
            missing.append((cx, cy))
            continue
        d = min(((cx - x) ** 2 + (cy - y) ** 2) ** 0.5
                for x, y in yolo_l1_cs)
        if d > 30:
            missing.append((cx, cy))
    if missing:
        print(f"  HSV 有 YOLO-L1 没 ({len(missing)} 张): {missing[:5]}")

    # 生成对比图 (HSV / YOLO+v按物品)
    panel_hsv = draw_hsv_panel(img, hsv_all, f"HSV all (含槽)")
    panel_new = render(img, hits, lambda h: h["is_l1"],
                       f"YOLO + v>=V_ref[name]-{DELTA_MAX}")
    grid = np.hstack([panel_hsv, panel_new])
    cv2.line(grid, (img.shape[1], 0),
             (img.shape[1], grid.shape[0]), (255, 255, 0), 2)
    stem = Path(src).stem
    out = Path(src).parent / f"_l1_per_item_{stem}.png"
    small = cv2.resize(grid, None, fx=0.55, fy=0.55,
                       interpolation=cv2.INTER_AREA)
    out_s = Path(src).parent / f"_l1_per_item_{stem}_small.png"
    cv2.imwrite(str(out), grid)
    cv2.imwrite(str(out_s), small)
    print(f"  saved -> {out_s.name}")


def main():
    det = SheepDetector()
    v_ref = build_v_ref()
    print(f"按物品 V 阈值 (V_ref - {DELTA_MAX}):")
    for name in sorted(v_ref, key=lambda n: v_ref[n]):
        print(f"  {name:>6s}  thresh={v_ref[name] - DELTA_MAX:.0f}")
    for src in ["raw/test_000/step_020.png", "raw/test_000/step_032.png"]:
        run(src, det, v_ref)


if __name__ == "__main__":
    main()
