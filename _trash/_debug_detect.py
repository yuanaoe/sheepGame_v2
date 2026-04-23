"""
单帧检测+分类调试工具。

用法:
    python _debug_detect.py raw/test_001/step_003.png
    → 输出 raw/test_001/step_003_annot.png + 终端打印每块结果
"""
import os
import sys
import cv2
import numpy as np

from match_tile import (
    load_templates, find_tile_bboxes, classify_crop, annotate, _imread_u
)


def main(img_path):
    tpls = load_templates()
    print(f"载入模板 {len(tpls)} 个: {list(tpls.keys())}")

    bgr = _imread_u(img_path)
    if bgr is None:
        raise SystemExit(f"读图失败: {img_path}")
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    print(f"图像尺寸: {rgb.shape[1]}x{rgb.shape[0]}")

    boxes = find_tile_bboxes(rgb)
    n_bright = sum(1 for b in boxes if b[4] == "bright")
    n_dim = len(boxes) - n_bright
    print(f"候选瓦片 bbox: {len(boxes)} (bright={n_bright}, dim={n_dim})")

    results = []
    for i, (x, y, w, h, kind) in enumerate(boxes):
        crop = rgb[y:y + h, x:x + w]
        scores = classify_crop(crop, tpls)
        label, conf = scores[0]
        top2 = scores[1]
        print(f"  #{i:02d} [{kind}] ({x},{y},{w}x{h}) → {label} {conf:.3f} "
              f"(#2 {top2[0]} {top2[1]:.3f})")
        results.append((x, y, w, h, kind, label, conf))

    out = annotate(rgb, results)
    base, ext = os.path.splitext(img_path)
    out_path = f"{base}_annot{ext}"
    ok, buf = cv2.imencode(ext, out)
    if ok:
        with open(out_path, "wb") as f:
            f.write(buf.tobytes())
        print(f"已保存: {out_path}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("用法: python _debug_detect.py <image_path>")
        sys.exit(1)
    main(sys.argv[1])
