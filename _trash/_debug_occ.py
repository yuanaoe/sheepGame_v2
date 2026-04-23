"""遮挡瓦片检测准确度测试。

策略:
  1) 原有 find_tile_bboxes (白卡 V>200 严)  -> bright 层
  2) 放松 V 门槛到 V>130  -> bright ∪ dim
  3) dim = (2) \ (1)  （按 bbox IOU 去重）
  4) 对两层都做 classify_crop, 标注输出

用法: python _debug_occ.py raw/test_004/step_050.png [out.png]
"""
import os
import sys
import cv2
import numpy as np

from match_tile import (_imread_u, load_templates, classify_crop, annotate,
                        find_tile_bboxes)


def find_any_tiles(img_rgb, v_min=130, s_max=90,
                   w_range=(55, 160), h_range=(60, 180),
                   aspect_range=(0.55, 1.2),
                   board_top_frac=0.12, board_bot_frac=0.95):
    """比 find_tile_bboxes 宽松: 允许暗卡 (V>130)。"""
    h_img = img_rgb.shape[0]
    hsv = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2HSV)
    mask = cv2.inRange(hsv, (0, 0, v_min), (180, s_max, 255))
    y0 = int(h_img * board_top_frac)
    y1 = int(h_img * board_bot_frac)
    mask[:y0, :] = 0
    mask[y1:, :] = 0
    num, _, stats, _ = cv2.connectedComponentsWithStats(mask, connectivity=8)
    boxes = []
    for i in range(1, num):
        x, y, w, h, _area = stats[i]
        if not (w_range[0] <= w <= w_range[1]):
            continue
        if not (h_range[0] <= h <= h_range[1]):
            continue
        ar = w / float(h)
        if not (aspect_range[0] <= ar <= aspect_range[1]):
            continue
        boxes.append((int(x), int(y), int(w), int(h)))
    return boxes


def iou(a, b):
    ax0, ay0, aw, ah = a[:4]; bx0, by0, bw, bh = b[:4]
    ax1, ay1 = ax0 + aw, ay0 + ah
    bx1, by1 = bx0 + bw, by0 + bh
    ix0, iy0 = max(ax0, bx0), max(ay0, by0)
    ix1, iy1 = min(ax1, bx1), min(ay1, by1)
    iw, ih = max(0, ix1 - ix0), max(0, iy1 - iy0)
    inter = iw * ih
    u = aw * ah + bw * bh - inter
    return inter / u if u else 0.0


def main(src, out=None):
    out = out or "_occ_" + os.path.basename(src)
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    tpls = load_templates()

    bright = find_tile_bboxes(rgb)                             # [(x,y,w,h,kind)]
    all_boxes = find_any_tiles(rgb)                            # [(x,y,w,h)]

    b_simple = [b[:4] for b in bright]
    dim = []
    for box in all_boxes:
        if any(iou(box, bb) > 0.4 for bb in b_simple):
            continue
        dim.append(box)

    results = []
    for (x, y, w, h, _k) in bright:
        label, conf = classify_crop(rgb[y:y+h, x:x+w], tpls)[0]
        results.append((x, y, w, h, "bright", label, conf))
    for (x, y, w, h) in dim:
        label, conf = classify_crop(rgb[y:y+h, x:x+w], tpls)[0]
        results.append((x, y, w, h, "dim", label, conf))

    # 打印汇总
    print(f"bright={len(bright)}  dim={len(dim)}  total={len(results)}")
    print("\n-- bright --")
    for r in sorted([r for r in results if r[4] == "bright"], key=lambda r:(r[1],r[0])):
        print(f"  ({r[0]:3d},{r[1]:4d}) {r[2]}x{r[3]}  {r[5]:<8s} {r[6]:.2f}")
    print("\n-- dim --")
    for r in sorted([r for r in results if r[4] == "dim"], key=lambda r:(r[1],r[0])):
        print(f"  ({r[0]:3d},{r[1]:4d}) {r[2]}x{r[3]}  {r[5]:<8s} {r[6]:.2f}")

    vis = annotate(rgb, results)
    ok, buf = cv2.imencode(".png", vis)
    with open(out, "wb") as f:
        f.write(buf.tobytes())
    print(f"\n-> {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
