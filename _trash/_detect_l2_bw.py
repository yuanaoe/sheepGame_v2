"""基于 _dbg_green.png 的 L2+ 物品检测 (v2 — 破网版):
  - 诊断发现: 整个瓦片栈因为每张瓦片的黑色描边而连成一整个巨大连通域
    (L11, area~106k, bbox 523x681), 所有 25 个"独立"中等黑斑都是 L1 图标
    本体, 躺在各自 L1 bbox 里. L2+ 填色图标其实都被那张"网"吞掉了.
  - 破网流程:
      1) 读 _dbg_green.png, UI 区域抹白
      2) 把所有 L1 bbox 涂白 (干掉 L1 图标和 L1 边框)
      3) 腐蚀 5x5 → 把瓦片之间的细描边切断
      4) 剩下的黑色连通域 = L2+ 填色图标核心
      5) 每个核心推一个 70x70 框 (质心向外扩到 ICON 尺寸)

用法: python _detect_l2_bw.py raw/test_004/step_050.png [dbg=_dbg_green.png]
"""
import os
import sys
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, find_tile_bboxes, _get_font

ICON = 70
ERODE_K = 7          # 7x7 kernel 切断瓦片描边 + 长条 shelf
MIN_AREA = 250       # 腐蚀后核心面积下限
MAX_AREA = 3000      # 上限 (避免没断干净的链)
MIN_WH = 20          # bbox 每一边最短 (排除长条 shelf/墙)
MAX_ASPECT = 2.2     # bbox 宽高比上限
MERGE_DIST = 30      # 质心距合并阈值


def mask_ui_regions(gray):
    H, W = gray.shape
    m = gray.copy()
    m[:int(H * 0.18), :] = 255
    m[int(H * 0.72):, :] = 255
    m[:, :int(W * 0.05)] = 255
    m[:, int(W * 0.95):] = 255
    return m


def main(src, dbg="_dbg_green.png"):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    bright = [b for b in bright if b[2] <= 85 and b[3] <= 85]
    print(f"image {W}x{H}  L1 count = {len(bright)}")

    bw = cv2.imread(dbg, cv2.IMREAD_GRAYSCALE)
    if bw is None:
        print(f"ERROR: cannot read {dbg}")
        return
    bw = mask_ui_regions(bw)

    # 1) 先把 L1 bbox 涂白 (扩一点边缘保证吃掉 L1 自身的黑描边环)
    bw_no_l1 = bw.copy()
    pad = 4
    for (x, y, w, h, _k) in bright:
        x0, y0 = max(0, x - pad), max(0, y - pad)
        x1, y1 = min(W, x + w + pad), min(H, y + h + pad)
        bw_no_l1[y0:y1, x0:x1] = 255

    # 2) 二值化
    black_mask = (bw_no_l1 < 128).astype(np.uint8)

    # 3) 腐蚀: 把瓦片之间的细描边切断, 保留填色图标内部
    kernel = cv2.getStructuringElement(cv2.MORPH_RECT, (ERODE_K, ERODE_K))
    eroded = cv2.erode(black_mask, kernel, iterations=1)

    # 4) 连通域分析
    n_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(eroded, connectivity=8)
    print(f"腐蚀后 black components: {n_labels - 1}")

    cands = []
    for lbl in range(1, n_labels):
        x, y, w, h, area = stats[lbl]
        if area < MIN_AREA or area > MAX_AREA:
            continue
        if w < MIN_WH or h < MIN_WH:
            continue
        if max(w, h) / max(1, min(w, h)) > MAX_ASPECT:
            continue
        cx, cy = centroids[lbl]
        cands.append((int(round(cx)), int(round(cy)), int(area), (int(x), int(y), int(w), int(h))))

    # 5) 合并近邻质心
    cands.sort(key=lambda c: -c[2])
    merged = []
    for c in cands:
        cx, cy = c[0], c[1]
        dup = False
        for mo in merged:
            if abs(cx - mo[0]) < MERGE_DIST and abs(cy - mo[1]) < MERGE_DIST:
                dup = True
                break
        if not dup:
            merged.append(c)
    merged.sort(key=lambda c: (c[1] // 20, c[0]))

    print(f"filtered/merged L2+ candidates: {len(merged)}")
    for i, (cx, cy, area, bb) in enumerate(merged):
        print(f"  #{i:02d}  centroid=({cx},{cy})  area={area}  bbox={bb}")

    # 每个核心 → 70x70 框 (中心=质心)
    l2_boxes = [(cx - ICON // 2, cy - ICON // 2) for (cx, cy, _a, _b) in merged]

    # 可视化: 所有 L2 框全画 (不限 5 个)
    palette = [(230, 25, 75), (60, 180, 75), (255, 225, 25),
               (0, 130, 200), (245, 130, 48), (145, 30, 180),
               (70, 240, 240), (240, 50, 230), (210, 245, 60),
               (250, 190, 190), (0, 128, 128), (220, 190, 255)]

    pil = Image.fromarray(rgb)
    overlay = np.array(pil).copy()
    for rank, (lx, ly) in enumerate(l2_boxes):
        c = palette[rank % len(palette)]
        x0, y0 = max(0, lx), max(0, ly)
        x1, y1 = min(W, lx + ICON), min(H, ly + ICON)
        overlay[y0:y1, x0:x1] = np.array(c, dtype=np.uint8)
    blended = cv2.addWeighted(overlay, 0.45, np.array(pil), 0.55, 0)
    pil = Image.fromarray(blended)
    draw = ImageDraw.Draw(pil)
    font = _get_font(20)

    for (x, y, w, h, _k) in bright:
        draw.rectangle([x, y, x + w, y + h], outline=(50, 80, 220), width=2)

    for rank, (lx, ly) in enumerate(l2_boxes):
        c = palette[rank % len(palette)]
        dark = tuple(int(v * 0.45) for v in c)
        draw.rectangle([lx, ly, lx + ICON, ly + ICON], outline=dark, width=3)
        label = f"{rank}"
        tx, ty = lx + 4, ly + 4
        try:
            l, t, r, b = draw.textbbox((tx, ty), label, font=font)
            draw.rectangle([l - 2, t - 2, r + 2, b + 2], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), label, fill=dark, font=font)

    out = "_l2bw_step_050.png"
    cv2.imwrite(out, cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR))
    img = cv2.imread(out)
    crop = img[int(H * 0.10):int(H * 0.72), int(W * 0.05):int(W * 0.98)]
    cv2.imwrite("_l2bw_step_050_crop.png", crop)
    # 也把腐蚀后的 mask 输出供观察
    eroded_vis = (eroded * 255).astype(np.uint8)
    cv2.imwrite("_l2bw_eroded.png", eroded_vis)
    print(f"-> {out}")
    print(f"-> _l2bw_step_050_crop.png")
    print(f"-> _l2bw_eroded.png (腐蚀后黑白图)")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    src = sys.argv[1] if len(sys.argv) > 1 else "raw/test_004/step_050.png"
    main(src)
