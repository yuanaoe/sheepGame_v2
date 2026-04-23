"""批量验证 V_ref delta 判定在多张图上的双峰稳定性.

对每张输入图: 跑 YOLO → 算每 hit 的 delta → 打印分布直方 + 挑阈值建议.
单次加载 YOLO 模型, 复用.
"""
import os
import sys
from pathlib import Path

_PR = Path(__file__).resolve().parents[1]
os.chdir(_PR)
sys.path.insert(0, str(_PR))

import cv2  # noqa: E402
from games.sheep.detect import SheepDetector  # noqa: E402
from sheep_core.image_utils import imread_u  # noqa: E402
from test111._step9_brightness_ref import (  # noqa: E402
    build_v_ref, sample_white_v_bbox, classify, DELTA_L1_MAX, DELTA_L2_MIN,
)


SRCS = [
    "raw/test_000/step_000.png",
    "raw/test_000/step_007.png",
    "raw/test_000/step_015.png",
    "raw/test_000/step_032.png",
]


def histogram(deltas, bucket=5, max_delta=120):
    """打印文本直方图."""
    bins = [0] * ((max_delta // bucket) + 1)
    for d in deltas:
        idx = min(len(bins) - 1, max(0, int(d) // bucket))
        bins[idx] += 1
    for i, c in enumerate(bins):
        if c == 0:
            continue
        bar = "█" * c
        lo, hi = i * bucket, (i + 1) * bucket - 1
        print(f"    delta {lo:3d}-{hi:3d}: {c:2d}  {bar}")


def main():
    det = SheepDetector()
    v_ref = build_v_ref()

    for src in SRCS:
        p = Path(src)
        if not p.exists():
            print(f"[skip] {src}")
            continue
        img = imread_u(src)
        img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        hits = det.detect(img)
        deltas = []
        for h in hits:
            v = sample_white_v_bbox(img_rgb, h["bbox"])
            vr = v_ref.get(h["name"])
            if vr is None:
                continue
            h["delta"] = vr - v
            h["tag"] = classify(h["delta"])
            deltas.append(h["delta"])

        from collections import Counter
        dist = Counter(h.get("tag") for h in hits)
        l1_deltas = sorted(h["delta"] for h in hits if h["tag"] == "L1")
        mid_deltas = sorted(h["delta"] for h in hits if h["tag"] == "mid")
        l2_deltas = sorted(h["delta"] for h in hits if h["tag"] == "L2+")

        print(f"\n=== {src} ===")
        print(f"  hits={len(hits)}  分布={dict(dist)}")
        if l1_deltas:
            print(f"  L1   delta: {l1_deltas[0]:.1f} ~ {l1_deltas[-1]:.1f}  "
                  f"median={l1_deltas[len(l1_deltas)//2]:.1f}")
        if mid_deltas:
            print(f"  mid  delta: {mid_deltas[0]:.1f} ~ {mid_deltas[-1]:.1f}")
        if l2_deltas:
            print(f"  L2+  delta: {l2_deltas[0]:.1f} ~ {l2_deltas[-1]:.1f}  "
                  f"median={l2_deltas[len(l2_deltas)//2]:.1f}")
        # 关键间隙
        if mid_deltas and l2_deltas:
            gap = l2_deltas[0] - mid_deltas[-1]
            print(f"  mid→L2+ 间隙: {gap:.1f}")
        elif l1_deltas and l2_deltas:
            gap = l2_deltas[0] - l1_deltas[-1]
            print(f"  L1→L2+ 间隙: {gap:.1f}")
        print(f"  直方图 (bucket=5):")
        histogram(deltas)


if __name__ == "__main__":
    main()
