"""YOLO bbox + 几何 + 亮度 三路联合判 L1.

思路:
  1. YOLO 拿到 60 张 bbox (含 L1+L2+...)
  2. 对每张 bbox 采样"卡内白边像素" (S<80 & V>120) 的 V 均值 → v_white
  3. 几何判: c 被其他 o 的 y0 错位压 → non-L1
  4. 亮度判: v_white >= V_L1_MIN → 亮 L1; <= V_L2_MAX → 暗 L2+
  5. 联合投票 (见下表):
        geom=L1,  bright   → L1 ✓
        geom=L1,  dark     → L2+ (几何被幽灵骗)
        geom=nonL1, bright → L1 (几何把相邻误判堆叠)
        geom=nonL1, dark   → non-L1 ✓
  6. 输出两张图:
        *_vbright.png  —— 每张卡标 V 值 + 几何判定, 看分布
        *_combined.png —— 联合判定最终 L1

用法: python test111/_step7_yolo_l1_brightness.py [src_png]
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


V_L1_MIN = 215   # V >= 这就很亮, 基本是 L1
V_L2_MAX = 195   # V <= 这就偏暗, 基本是 L2+
# 195-215 之间是模糊区, 交给几何判定


def sample_white_v(img_rgb, bbox):
    """采样 bbox 内"白/浅色"像素的 V 均值, 避开彩色图标和深色阴影."""
    x0, y0, x1, y1 = bbox
    patch = img_rgb[y0:y1, x0:x1]
    if patch.size == 0:
        return 0.0
    hsv = cv2.cvtColor(patch, cv2.COLOR_RGB2HSV)
    S, V = hsv[:, :, 1], hsv[:, :, 2]
    mask = (S < 80) & (V > 120)
    if int(mask.sum()) < 5:
        return float(V.mean())
    return float(V[mask].mean())


def bright_label(v):
    if v >= V_L1_MIN:
        return "bright"
    if v <= V_L2_MAX:
        return "dark"
    return "mid"


def combine(geom_l1, bright):
    """几何 + 亮度 联合投票."""
    if geom_l1 and bright == "bright":
        return "L1"            # 双重验证
    if geom_l1 and bright == "dark":
        return "L2?"           # 几何被幽灵骗, 其实被压 (亮度暗)
    if not geom_l1 and bright == "bright":
        return "L1?"           # 几何把相邻误判堆叠, 其实没被压 (亮度亮)
    if not geom_l1 and bright == "dark":
        return "L2+"           # 双重验证
    # bright == "mid" 模糊区, 跟几何
    return "L1" if geom_l1 else "L2+"


def draw_vis_with_v(img, hits):
    """每张 bbox 画框 + 标 V 值 + 几何 L1/非L1 颜色."""
    vis = img.copy()
    for h in hits:
        x0, y0, x1, y1 = h["bbox"]
        v = h["v_white"]
        color = (0, 220, 0) if h["geom_l1"] else (60, 60, 220)
        cv2.rectangle(vis, (x0, y0), (x1, y1), color, 1)
        label = f"V{int(v)}"
        cv2.putText(vis, label, (x0 + 2, y0 + 14),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 255, 255),
                    2, cv2.LINE_AA)
        cv2.putText(vis, label, (x0 + 2, y0 + 14),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.4, color,
                    1, cv2.LINE_AA)
    return vis


def draw_vis_combined(img, hits):
    """联合判定结果: L1 绿, L1? 黄 (几何 non 但亮度亮), L2? 橙, L2+ 红."""
    vis = img.copy()
    overlay = vis.copy()
    palette = {
        "L1":  (0, 220, 0),    # 绿
        "L1?": (0, 200, 230),  # 黄
        "L2?": (0, 140, 255),  # 橙
        "L2+": (60, 60, 220),  # 红
    }
    for h in hits:
        x0, y0, x1, y1 = h["bbox"]
        tag = h["final"]
        col = palette[tag]
        # L2+ 用半透明填充
        if tag == "L2+":
            cv2.rectangle(overlay, (x0, y0), (x1, y1), col, -1)
    vis = cv2.addWeighted(overlay, 0.35, vis, 0.65, 0)
    for h in hits:
        x0, y0, x1, y1 = h["bbox"]
        tag = h["final"]
        col = palette[tag]
        thick = 2 if tag.startswith("L1") else 1
        cv2.rectangle(vis, (x0, y0), (x1, y1), col, thick)
        if tag.startswith("L1"):
            label = f"{tag} {h['name']}"
            (tw, th), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX,
                                          0.4, 1)
            cv2.rectangle(vis, (x0, y0 - th - 4),
                          (x0 + tw + 4, y0), col, -1)
            cv2.putText(vis, label, (x0 + 2, y0 - 2),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 255, 255),
                        1, cv2.LINE_AA)
    return vis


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

    # 几何 L1
    for h in hits:
        h["geom_l1"] = is_clickable(h, hits)
        h["v_white"] = sample_white_v(img_rgb, h["bbox"])
        h["bright"] = bright_label(h["v_white"])
        h["final"] = combine(h["geom_l1"], h["bright"])

    # ── 分布统计打印 ─────────────────────────────────────────
    geom_l1 = [h for h in hits if h["geom_l1"]]
    geom_non = [h for h in hits if not h["geom_l1"]]
    print(f"\n[geom]  L1={len(geom_l1)}  non-L1={len(geom_non)}")
    if geom_l1:
        vs = sorted(h["v_white"] for h in geom_l1)
        print(f"  geom-L1    V 均={np.mean(vs):.1f}  min={vs[0]:.0f} "
              f"max={vs[-1]:.0f}  中位={vs[len(vs)//2]:.0f}")
    if geom_non:
        vs = sorted(h["v_white"] for h in geom_non)
        print(f"  geom-nonL1 V 均={np.mean(vs):.1f}  min={vs[0]:.0f} "
              f"max={vs[-1]:.0f}  中位={vs[len(vs)//2]:.0f}")

    from collections import Counter
    final_dist = Counter(h["final"] for h in hits)
    print(f"\n[combined]  {dict(final_dist)}")
    print(f"  (L1 双验证, L1?=亮度救回 非几何L1, "
          f"L2?=几何说L1但暗 疑被压, L2+=双验证非L1)")

    # ── 图 1: 每卡 V 值 + 几何判定色 ──────────────────────
    v1 = draw_vis_with_v(img, hits)
    cv2.rectangle(v1, (0, 0), (v1.shape[1], 30), (0, 0, 0), -1)
    cv2.putText(v1, f"V brightness per bbox (geom: green=L1, red=nonL1)",
                (8, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 255),
                1, cv2.LINE_AA)
    out1 = out_dir / f"_yolo_l1_vbright_{stem}.png"
    cv2.imwrite(str(out1), v1)

    # ── 图 2: 联合判定 ───────────────────────────────────
    v2 = draw_vis_combined(img, hits)
    cv2.rectangle(v2, (0, 0), (v2.shape[1], 30), (0, 0, 0), -1)
    t = (f"combined  L1={final_dist['L1']}  L1?={final_dist['L1?']}  "
         f"L2?={final_dist['L2?']}  L2+={final_dist['L2+']}")
    cv2.putText(v2, t, (8, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.5,
                (0, 255, 255), 1, cv2.LINE_AA)
    out2 = out_dir / f"_yolo_l1_combined_{stem}.png"
    cv2.imwrite(str(out2), v2)

    print(f"\nsaved -> {out1}")
    print(f"saved -> {out2}")


if __name__ == "__main__":
    src = sys.argv[1] if len(sys.argv) > 1 else "raw/test_000/step_032.png"
    main(src)
