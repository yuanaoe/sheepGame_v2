"""4 张图 L1 判定 2x2 拼图, 方便一张图看全阈值稳定性.
左上: step_000 (开局)  右上: step_007 (早期)
左下: step_015 (残局)  右下: step_032 (复杂方阵)
"""
import os, sys
from pathlib import Path

import cv2
import numpy as np

_PR = Path(__file__).resolve().parents[1]
os.chdir(_PR); sys.path.insert(0, str(_PR))

from games.sheep.detect import SheepDetector  # noqa: E402
from sheep_core.image_utils import imread_u   # noqa: E402
from test111._step9_brightness_ref import (   # noqa: E402
    build_v_ref, sample_white_v_bbox, classify,
    DELTA_L1_MAX, DELTA_L2_MIN,
)

SRCS = [
    "raw/test_000/step_000.png",
    "raw/test_000/step_007.png",
    "raw/test_000/step_015.png",
    "raw/test_000/step_032.png",
]


def render_one(det, v_ref, src):
    img = imread_u(src)
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    hits = det.detect(img)
    for h in hits:
        h["v"] = sample_white_v_bbox(img_rgb, h["bbox"])
        vr = v_ref.get(h["name"])
        h["delta"] = (vr - h["v"]) if vr is not None else 999
        h["tag"] = classify(h["delta"]) if vr is not None else "?"

    vis = img.copy()
    overlay = vis.copy()
    for h in hits:
        if h["tag"] == "L2+":
            x0, y0, x1, y1 = h["bbox"]
            cv2.rectangle(overlay, (x0, y0), (x1, y1), (60, 60, 220), -1)
    vis = cv2.addWeighted(overlay, 0.35, vis, 0.65, 0)

    palette = {"L1": (0, 220, 0), "mid": (0, 200, 230),
               "L2+": (60, 60, 220), "?": (150, 150, 150)}
    for h in hits:
        x0, y0, x1, y1 = h["bbox"]
        col = palette[h["tag"]]
        thick = 2 if h["tag"] == "L1" else 1
        cv2.rectangle(vis, (x0, y0), (x1, y1), col, thick)
        label = f"{h['delta']:+.0f}" if h["delta"] != 999 else "?"
        (tw, th), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX,
                                      0.45, 2)
        tx = x0 + (x1 - x0 - tw) // 2
        ty = y0 + (y1 - y0 + th) // 2
        cv2.putText(vis, label, (tx, ty),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 0), 3, cv2.LINE_AA)
        cv2.putText(vis, label, (tx, ty),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.45, col, 1, cv2.LINE_AA)

    from collections import Counter
    c = Counter(h["tag"] for h in hits)
    title = (f"{Path(src).parent.name}/{Path(src).name}  "
             f"hits={len(hits)}  L1={c['L1']} mid={c['mid']} L2+={c['L2+']}")
    cv2.rectangle(vis, (0, 0), (vis.shape[1], 30), (0, 0, 0), -1)
    cv2.putText(vis, title, (8, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.55,
                (0, 255, 255), 1, cv2.LINE_AA)
    return vis


def main():
    det = SheepDetector()
    v_ref = build_v_ref()

    panels = [render_one(det, v_ref, s) for s in SRCS]
    # 尺寸统一 (所有图应该一样 574x1048, 稳妥 resize 取第一张)
    h0, w0 = panels[0].shape[:2]
    panels = [cv2.resize(p, (w0, h0)) if p.shape[:2] != (h0, w0) else p
              for p in panels]

    top = np.hstack([panels[0], panels[1]])
    bot = np.hstack([panels[2], panels[3]])
    grid = np.vstack([top, bot])
    # 画 2x2 分割线
    cv2.line(grid, (w0, 0), (w0, grid.shape[0]), (255, 255, 0), 2)
    cv2.line(grid, (0, h0), (grid.shape[1], h0), (255, 255, 0), 2)

    # 太大写盘, 缩小一半写一个预览
    out = _PR / "_l1_vref_quad.png"
    cv2.imwrite(str(out), grid)
    small = cv2.resize(grid, None, fx=0.5, fy=0.5,
                       interpolation=cv2.INTER_AREA)
    out_s = _PR / "_l1_vref_quad_small.png"
    cv2.imwrite(str(out_s), small)
    print(f"saved -> {out}  ({grid.shape[1]}x{grid.shape[0]})")
    print(f"saved -> {out_s}  ({small.shape[1]}x{small.shape[0]})")


if __name__ == "__main__":
    main()
