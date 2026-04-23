"""单一 V 阈值二分 L1/非L1 可视化. 无 mid 档."""
import os, sys
from pathlib import Path

import cv2
import numpy as np

_PR = Path(__file__).resolve().parents[1]
os.chdir(_PR); sys.path.insert(0, str(_PR))

from games.sheep.detect import SheepDetector  # noqa: E402
from sheep_core.image_utils import imread_u   # noqa: E402
from test111._step9_brightness_ref import sample_white_v_bbox  # noqa: E402


def render(img, hits, v_thresh):
    vis = img.copy()
    overlay = vis.copy()
    for h in hits:
        if h["v"] < v_thresh:
            x0, y0, x1, y1 = h["bbox"]
            cv2.rectangle(overlay, (x0, y0), (x1, y1), (60, 60, 220), -1)
    vis = cv2.addWeighted(overlay, 0.35, vis, 0.65, 0)
    for h in hits:
        x0, y0, x1, y1 = h["bbox"]
        is_l1 = h["v"] >= v_thresh
        col = (0, 220, 0) if is_l1 else (60, 60, 220)
        cv2.rectangle(vis, (x0, y0), (x1, y1), col, 2 if is_l1 else 1)
        label = f"{int(h['v'])}"
        (tw, th), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX,
                                      0.45, 2)
        tx = x0 + (x1 - x0 - tw) // 2
        ty = y0 + (y1 - y0 + th) // 2
        cv2.putText(vis, label, (tx, ty),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 0), 3, cv2.LINE_AA)
        cv2.putText(vis, label, (tx, ty),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.45, col, 1, cv2.LINE_AA)
    n_l1 = sum(1 for h in hits if h["v"] >= v_thresh)
    title = f"v >= {v_thresh}   L1 = {n_l1}/{len(hits)}"
    cv2.rectangle(vis, (0, 0), (vis.shape[1], 28), (0, 0, 0), -1)
    cv2.putText(vis, title, (8, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.55,
                (0, 255, 255), 1, cv2.LINE_AA)
    return vis


def main():
    src = "raw/test_000/step_032.png"
    img = imread_u(src)
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    det = SheepDetector()
    hits = det.detect(img)
    for h in hits:
        h["v"] = sample_white_v_bbox(img_rgb, h["bbox"])

    for thr in (230, 240):
        vis = render(img, hits, thr)
        out = Path(src).parent / f"_l1_v{thr}_step_032.png"
        cv2.imwrite(str(out), vis)
        print(f"saved -> {out}")


if __name__ == "__main__":
    main()
