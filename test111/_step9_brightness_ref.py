"""按物品归一化亮度判 L1 — 最简 + 物理直接.

思路:
  1. 每个物品 X, 从 templates/X.png 算 V_ref[X] (L1 状态的白区平均亮度)
  2. 对每张 YOLO hit: v = 采样白区亮度
     delta = V_ref[name] - v  (比参考暗多少)
  3. 判定:
       delta <= 10  → L1  (亮度和 L1 模板几乎一致)
       delta >= 30  → L2+ (明显暗 = 有阴影 = 被压)
       10 < delta < 30 → mid (模糊区)

输出:
  _yolo_l1_vref_{stem}.png — 可视化 L1/L2/mid + 每张卡的 delta 值
"""
import os
import sys
from pathlib import Path
from collections import Counter

import cv2
import numpy as np


_PR = Path(__file__).resolve().parents[1]
os.chdir(_PR)
sys.path.insert(0, str(_PR))

from games.sheep.detect import SheepDetector  # noqa: E402
from sheep_core.image_utils import imread_u, alpha_to_white  # noqa: E402


TEMPLATE_DIR = _PR / "templates"
DELTA_L1_MAX = 10    # delta <= 这个 → L1
DELTA_L2_MIN = 30    # delta >= 这个 → L2+


def sample_white_v(img_rgb):
    """采样图里"白/浅色"像素的平均 V, 避开彩色图标."""
    if img_rgb.size == 0:
        return 0.0
    hsv = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2HSV)
    S, V = hsv[:, :, 1], hsv[:, :, 2]
    mask = (S < 80) & (V > 120)
    if int(mask.sum()) < 5:
        return float(V.mean())
    return float(V[mask].mean())


def sample_white_v_bbox(img_rgb, bbox):
    x0, y0, x1, y1 = bbox
    return sample_white_v(img_rgb[y0:y1, x0:x1])


def build_v_ref():
    """从 16 张完整模板算每物品的 L1 参考 V."""
    v_ref = {}
    for p in sorted(TEMPLATE_DIR.glob("*.png")):
        stem = p.stem
        if "_" in stem:       # 只要无后缀的完整模板
            continue
        img = imread_u(p)
        if img is None:
            continue
        img = alpha_to_white(img)
        rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        v = sample_white_v(rgb)
        v_ref[stem] = v
    return v_ref


def classify(delta):
    if delta <= DELTA_L1_MAX:
        return "L1"
    if delta >= DELTA_L2_MIN:
        return "L2+"
    return "mid"


def main(src):
    src_path = Path(src)
    out_dir = src_path.parent
    stem = src_path.stem

    img = imread_u(src)
    if img is None:
        raise FileNotFoundError(src)
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

    det = SheepDetector()
    hits = det.detect(img)
    print(f"YOLO hits: {len(hits)}")

    v_ref = build_v_ref()
    print(f"\nV_ref per item (L1 参考亮度):")
    for name, v in sorted(v_ref.items(), key=lambda x: -x[1]):
        print(f"  {name:>6s}  V_ref={v:.1f}")

    # 每张 hit 算 delta 判定
    for h in hits:
        h["v"] = sample_white_v_bbox(img_rgb, h["bbox"])
        h["v_ref"] = v_ref.get(h["name"], None)
        if h["v_ref"] is None:
            h["delta"] = 999
            h["tag"] = "?"
        else:
            h["delta"] = h["v_ref"] - h["v"]
            h["tag"] = classify(h["delta"])

    dist = Counter(h["tag"] for h in hits)
    print(f"\n判定分布: {dict(dist)}")

    # 打印 L1 / L2+ / mid 每一档的 delta 分布
    for tag in ("L1", "mid", "L2+"):
        vs = sorted(h["delta"] for h in hits if h["tag"] == tag)
        if vs:
            print(f"  {tag:4s}  count={len(vs):2d}  "
                  f"delta min={vs[0]:.1f} median={vs[len(vs)//2]:.1f} "
                  f"max={vs[-1]:.1f}")

    # ── 可视化 ───────────────────────────────────────────
    vis = img.copy()
    # L2+ 红色半透明底
    overlay = vis.copy()
    for h in hits:
        if h["tag"] == "L2+":
            x0, y0, x1, y1 = h["bbox"]
            cv2.rectangle(overlay, (x0, y0), (x1, y1), (60, 60, 220), -1)
    vis = cv2.addWeighted(overlay, 0.35, vis, 0.65, 0)

    palette = {
        "L1":  (0, 220, 0),
        "mid": (0, 200, 230),
        "L2+": (60, 60, 220),
        "?":   (150, 150, 150),
    }
    for h in hits:
        x0, y0, x1, y1 = h["bbox"]
        col = palette[h["tag"]]
        thick = 2 if h["tag"] == "L1" else 1
        cv2.rectangle(vis, (x0, y0), (x1, y1), col, thick)
        # 在 bbox 中间显示 delta 数值
        label = f"{h['delta']:+.0f}" if h["delta"] != 999 else "?"
        (tw, th), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX,
                                      0.45, 2)
        tx = x0 + (x1 - x0 - tw) // 2
        ty = y0 + (y1 - y0 + th) // 2
        cv2.putText(vis, label, (tx, ty),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.45, (0, 0, 0), 3,
                    cv2.LINE_AA)
        cv2.putText(vis, label, (tx, ty),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.45, col, 1, cv2.LINE_AA)

    title = (f"V_ref-based L1   hits={len(hits)}  "
             f"L1={dist['L1']}  mid={dist['mid']}  L2+={dist['L2+']}  "
             f"(delta<={DELTA_L1_MAX}=L1, >={DELTA_L2_MIN}=L2+)")
    cv2.rectangle(vis, (0, 0), (vis.shape[1], 28), (0, 0, 0), -1)
    cv2.putText(vis, title, (8, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.5,
                (0, 255, 255), 1, cv2.LINE_AA)

    out = out_dir / f"_yolo_l1_vref_{stem}.png"
    cv2.imwrite(str(out), vis)
    out2 = out_dir / f"_yolo_l1_vref_{stem}_2x.png"
    vis2 = cv2.resize(vis, None, fx=2.0, fy=2.0,
                      interpolation=cv2.INTER_NEAREST)
    cv2.imwrite(str(out2), vis2)
    print(f"\nsaved -> {out}")
    print(f"saved -> {out2}")


if __name__ == "__main__":
    src = sys.argv[1] if len(sys.argv) > 1 else "raw/test_000/step_032.png"
    main(src)
