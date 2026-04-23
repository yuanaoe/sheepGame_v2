"""在 step_138.png 上跑现有的 L1 检测+NCC 分类管线, 把每个物品用数字+标签标出来.

流程 (和 sheep.py 保持一致):
  1. find_tile_bboxes(raw_rgb): HSV 白卡连通域, 返回 (x, y, w, h, kind) 列表
  2. 方阵 bbox 过滤: 中心在 BOARD_BBOX 内, w<90 & h<90 (排除底部 queue)
  3. classify_crop(crop, templates): 16 个原模板 NCC 找 top1 label
  4. 在原图上画红框 + 编号 + 标签
"""
import os
import sys
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from match_tile import _imread_u, find_tile_bboxes, classify_crop, load_templates

BOARD_BBOX = (164, 447, 698, 1076)


def _draw_label(pil_img, xy, text, color):
    draw = ImageDraw.Draw(pil_img)
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/msyh.ttc", 14)
    except Exception:
        font = ImageFont.load_default()
    draw.text(xy, text, fill=color, font=font)


def main(src="test111/step_138.png",
         out="test111/_step_detect.png"):
    raw_bgr = _imread_u(src)
    raw_rgb = cv2.cvtColor(raw_bgr, cv2.COLOR_BGR2RGB)
    H, W = raw_bgr.shape[:2]
    bx0, by0, bx1, by1 = BOARD_BBOX
    print(f"输入: {src}  {W}x{H}  方阵 bbox: ({bx0},{by0})-({bx1},{by1})")

    tpls = load_templates()     # dict[name] -> RGB (MATCH_SIZE x MATCH_SIZE)
    print(f"加载 {len(tpls)} 个模板: {sorted(tpls.keys())}")

    boxes = find_tile_bboxes(raw_rgb)
    print(f"find_tile_bboxes 命中 {len(boxes)} 个白卡")

    l1 = []
    for (x, y, w, h, kind) in boxes:
        if w >= 90 or h >= 90:
            continue
        cx, cy = x + w // 2, y + h // 2
        if cx < bx0 or cx >= bx1 or cy < by0 or cy >= by1:
            continue
        crop_rgb = raw_rgb[y:y + h, x:x + w]
        scores = classify_crop(crop_rgb, tpls)
        label, conf = scores[0]
        snd_label, snd_conf = scores[1]
        l1.append({
            "x": int(x), "y": int(y), "w": int(w), "h": int(h),
            "label": label, "conf": float(conf),
            "snd": snd_label, "snd_conf": float(snd_conf),
        })

    l1.sort(key=lambda t: (t["y"] // 20, t["x"]))
    print(f"\n方阵内 L1: {len(l1)}")
    print(f"{'#':>3} {'pos':>12} {'wxh':>7} {'label':>10} {'conf':>6} {'2nd':>10} {'2nd_c':>6}")
    for i, t in enumerate(l1):
        print(f"{i:>3d} ({t['x']:>3d},{t['y']:>3d}) {t['w']:>2d}x{t['h']:>2d} "
              f"{t['label']:>10s} {t['conf']:>+.3f} "
              f"{t['snd']:>10s} {t['snd_conf']:>+.3f}")

    # 画图: 红框 + "#i label conf"
    dbg = raw_bgr.copy()
    cv2.rectangle(dbg, (bx0, by0), (bx1 - 1, by1 - 1), (0, 0, 255), 3)
    for t in l1:
        x, y, w, h = t["x"], t["y"], t["w"], t["h"]
        cv2.rectangle(dbg, (x, y), (x + w, y + h), (0, 255, 255), 2)

    pil = Image.fromarray(cv2.cvtColor(dbg, cv2.COLOR_BGR2RGB))
    for i, t in enumerate(l1):
        x, y = t["x"], t["y"]
        # 大号编号
        _draw_label(pil, (x + 4, y + 2), f"#{i:02d}", (255, 0, 0))
        # 小号标签 + conf
        _draw_label(pil, (x + 2, y + t["h"] - 18),
                    f"{t['label']} {t['conf']:.2f}", (0, 0, 255))
    dbg = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
    cv2.imwrite(out, dbg)
    print(f"\n写出: {out}")
    return l1


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    main()
