"""YOLO + 模板形态学判 L1.

用户洞察: templates/ 里只有 16 张"完整模板" (无后缀) 可能对应 L1,
其余 192 张 "_上/_下/_左/_右/_左上/_右上/_左下/_右下/_缺XX"
天然就是被压形态, 必定 non-L1.

对每张 YOLO hit:
  1. 按 hit["name"] 取该物品的 13 个模板
  2. 每模板 matchTemplate(crop_resized, tpl) 取最大响应
  3. 最高分模板:
       无后缀  → L1
       带后缀  → non-L1 (并给出方向 "_上/_左下/_缺右上" 作为副产物)

输出:
  *_tpl.png 可视化: L1 绿 / non-L1 按露向着色 / 标出"最像的模板"

用法: python test111/_step8_yolo_l1_template.py [src_png]
"""
import os
import sys
from pathlib import Path
from collections import defaultdict, Counter

import cv2
import numpy as np


_PR = Path(__file__).resolve().parents[1]
os.chdir(_PR)
sys.path.insert(0, str(_PR))

from games.sheep.detect import SheepDetector  # noqa: E402
from sheep_core.image_utils import imread_u, alpha_to_white  # noqa: E402


TEMPLATE_DIR = _PR / "templates"
# 把 YOLO crop 统一 resize 到这个尺寸, 和完整模板一致
CANON_W, CANON_H = 120, 135


def load_templates_by_name():
    """按物品分组: templates_by_name[name] = {"": full, "_上": half_top, ...}"""
    out = defaultdict(dict)
    for p in sorted(TEMPLATE_DIR.glob("*.png")):
        stem = p.stem
        if "_" in stem:
            name, suffix = stem.split("_", 1)
            suffix = "_" + suffix
        else:
            name, suffix = stem, ""
        img = imread_u(p)
        if img is None:
            continue
        img = alpha_to_white(img)
        rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        out[name][suffix] = rgb
    return out


def classify_crop(crop_rgb, templates_for_name):
    """所有模板强制 resize 到 crop 同尺寸, matchTemplate 退化成逐像素 NCC.

    避免"半露模板能在 crop 里滑窗"的不公平优势.
    半露模板被拉伸变形, 对真 L1 的 crop 不会像; 真 L2 的 crop 因下半有阴影
    反而像"拉伸后的半露模板 + 阴影混合".
    """
    crop_r = cv2.resize(crop_rgb, (CANON_W, CANON_H),
                        interpolation=cv2.INTER_AREA)
    scores = {}
    for suffix, tpl in templates_for_name.items():
        tpl_r = cv2.resize(tpl, (CANON_W, CANON_H),
                           interpolation=cv2.INTER_AREA)
        res = cv2.matchTemplate(crop_r, tpl_r, cv2.TM_CCOEFF_NORMED)
        scores[suffix] = float(res[0, 0])
    best = max(scores, key=scores.get) if scores else ""
    return best, scores


def color_for_suffix(suffix):
    """L1 绿, 带后缀按方向着色 (可视化区分)."""
    if suffix == "":
        return (0, 220, 0)             # L1 绿
    if suffix in ("_上", "_左上", "_右上"):
        return (255, 140, 0)           # 顶部被压 橙
    if suffix in ("_下", "_左下", "_右下"):
        return (255, 60, 60)           # 底部被压 红
    if suffix in ("_左",):
        return (180, 60, 255)          # 左被压 紫
    if suffix in ("_右",):
        return (60, 200, 255)          # 右被压 青
    if suffix.startswith("_缺"):
        return (100, 100, 100)         # 缺角 灰
    return (128, 128, 128)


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

    tpl_map = load_templates_by_name()
    print(f"loaded templates: {sum(len(v) for v in tpl_map.values())} "
          f"across {len(tpl_map)} classes")

    # 对每张 hit 跑模板
    for h in hits:
        x0, y0, x1, y1 = h["bbox"]
        crop = img_rgb[y0:y1, x0:x1]
        if crop.size == 0 or h["name"] not in tpl_map:
            h["tpl_best"] = "?"
            h["tpl_score"] = 0.0
            continue
        best, scores = classify_crop(crop, tpl_map[h["name"]])
        h["tpl_best"] = best
        h["tpl_score"] = scores.get(best, 0.0)
        h["tpl_scores"] = scores

    # L1 = 最像完整模板
    l1 = [h for h in hits if h.get("tpl_best") == ""]
    non = [h for h in hits if h.get("tpl_best") != ""]
    print(f"L1 (完整模板最像) = {len(l1)}")
    print(f"non-L1 = {len(non)}")
    dist = Counter(h["tpl_best"] for h in non)
    print(f"non-L1 方向分布: {dict(dist)}")

    # 打印每张 hit 详细判定 (按 y 再 x 排序, 对应视觉从上到下左到右)
    print("\n--- 每张 hit 判定 ---")
    hits_sorted = sorted(hits, key=lambda h: (h["bbox"][1] // 30,
                                              h["bbox"][0]))
    for i, h in enumerate(hits_sorted):
        x0, y0, x1, y1 = h["bbox"]
        suf = h.get("tpl_best", "?")
        sc = h.get("tpl_score", 0.0)
        tag = "L1" if suf == "" else f"non-L1 {suf}"
        full_sc = h.get("tpl_scores", {}).get("", -1)
        print(f"  [{i:02d}] ({x0:3d},{y0:3d}) {h['name']:>4s} "
              f"conf={h['conf']:.2f}  → {tag:12s}  "
              f"best={sc:+.3f}  full={full_sc:+.3f}")

    # 可视化
    vis = img.copy()
    # non-L1 半透明背景 (灰)
    overlay = vis.copy()
    for h in non:
        x0, y0, x1, y1 = h["bbox"]
        cv2.rectangle(overlay, (x0, y0), (x1, y1), (80, 80, 80), -1)
    vis = cv2.addWeighted(overlay, 0.3, vis, 0.7, 0)

    # 画每个 hit 的外框 + 最佳模板后缀
    for h in hits:
        x0, y0, x1, y1 = h["bbox"]
        suf = h.get("tpl_best", "?")
        col = color_for_suffix(suf)
        thick = 2 if suf == "" else 1
        cv2.rectangle(vis, (x0, y0), (x1, y1), col, thick)
        if suf == "":
            label = f"L1 {h['name']}"
            (tw, th), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX,
                                          0.4, 1)
            cv2.rectangle(vis, (x0, y0 - th - 4), (x0 + tw + 4, y0),
                          col, -1)
            cv2.putText(vis, label, (x0 + 2, y0 - 2),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 255, 255),
                        1, cv2.LINE_AA)
        else:
            # 显示后缀作为压向提示
            cv2.putText(vis, suf.lstrip("_"), (x0 + 2, y0 + 12),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.35, (0, 0, 0),
                        2, cv2.LINE_AA)
            cv2.putText(vis, suf.lstrip("_"), (x0 + 2, y0 + 12),
                        cv2.FONT_HERSHEY_SIMPLEX, 0.35, col,
                        1, cv2.LINE_AA)

    cv2.rectangle(vis, (0, 0), (vis.shape[1], 28), (0, 0, 0), -1)
    cv2.putText(vis,
                f"template-form L1   hits={len(hits)}  L1={len(l1)}  "
                f"non-L1={len(non)}",
                (8, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 255),
                1, cv2.LINE_AA)

    out = out_dir / f"_yolo_l1_tpl_{stem}.png"
    cv2.imwrite(str(out), vis)
    print(f"saved -> {out}")

    # 放大 2x 版本, 让细节看得清
    vis2 = cv2.resize(vis, None, fx=2.0, fy=2.0,
                      interpolation=cv2.INTER_NEAREST)
    out2 = out_dir / f"_yolo_l1_tpl_{stem}_2x.png"
    cv2.imwrite(str(out2), vis2)
    print(f"saved -> {out2}")


if __name__ == "__main__":
    src = sys.argv[1] if len(sys.argv) > 1 else "raw/test_000/step_032.png"
    main(src)
