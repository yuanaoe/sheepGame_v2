"""L2 候选区域可视化 (方案 B' 第 1 步).

流程:
  1. HSV 白卡检测拿 L1 bbox 列表 (games.sheep.tiles.find_tile_bboxes)
  2. 按 x 升序, y 降序 排列 L1
  3. 对每张 L1 的 4 个角, 取 CARD_W x CARD_H 候选框 (角 = 候选框中心)
  4. 候选框与其它 L1 bbox 的重叠像素涂黑 (模板匹配时不参与)
  5. 输出一张可视化 PNG: 原图 + 绿 L1 框 + 橙候选框 + 黑色去除区

用法: python test111/_step5_l2_corner_candidates.py [src_png]
默认 src = raw/test_000/step_032.png.
"""
import os
import sys
from pathlib import Path

import cv2
import numpy as np


_PROJECT_ROOT = Path(__file__).resolve().parents[1]
os.chdir(_PROJECT_ROOT)
sys.path.insert(0, str(_PROJECT_ROOT))

from games.sheep.tiles import find_tile_bboxes  # noqa: E402
from sheep_core.image_utils import imread_u  # noqa: E402


CARD_W, CARD_H = 76, 85   # 固定整卡尺寸 (L1 连通域 w/h 有浮动, 候选框统一)


def corner_candidates(l1_bbox):
    """返回 L1 的 4 个角候选框 (x0, y0, x1, y1), 角=候选框中心."""
    x, y, w, h, *_ = l1_bbox
    corners = [(x, y), (x + w, y), (x, y + h), (x + w, y + h)]  # TL TR BL BR
    out = []
    for cx, cy in corners:
        x0 = cx - CARD_W // 2
        y0 = cy - CARD_H // 2
        x1 = x0 + CARD_W
        y1 = y0 + CARD_H
        out.append((x0, y0, x1, y1))
    return out


def main(src="raw/test_000/step_032.png"):
    img = imread_u(src)
    if img is None:
        raise FileNotFoundError(src)
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    H, W = img.shape[:2]

    l1s = find_tile_bboxes(img_rgb)   # [(x,y,w,h,'bright'), ...]
    # 按 x 升序, y 降序
    l1s_sorted = sorted(l1s, key=lambda b: (b[0], -b[1]))
    print(f"L1 count = {len(l1s_sorted)}")

    # 全部 L1 像素 mask (每个 L1 迭代时再 - 自身)
    l1_mask = np.zeros((H, W), np.uint8)
    for b in l1s_sorted:
        x, y, w, h = b[:4]
        l1_mask[y:y + h, x:x + w] = 1

    # 画布: 复制一份 BGR 原图, 半暗化让候选区域和 L1 框更显眼
    vis = (img.astype(np.float32) * 0.55).astype(np.uint8)

    # 第 1 遍: 填 "候选区的可用像素" (橙色半透明) 和 "被其它 L1 覆盖需去除的像素" (纯黑)
    orange = np.array([0, 140, 255], dtype=np.uint8)   # BGR
    black = np.array([0, 0, 0], dtype=np.uint8)
    cand_fill = np.zeros((H, W, 3), dtype=np.uint8)
    cand_fill_mask = np.zeros((H, W), dtype=np.uint8)
    black_mask = np.zeros((H, W), dtype=np.uint8)

    for idx, b in enumerate(l1s_sorted):
        x, y, w, h = b[:4]
        others = l1_mask.copy()
        others[y:y + h, x:x + w] = 0   # 排除自身, 只关心其它 L1
        for (cx0, cy0, cx1, cy1) in corner_candidates(b):
            cx0c, cy0c = max(0, cx0), max(0, cy0)
            cx1c, cy1c = min(W, cx1), min(H, cy1)
            if cx1c <= cx0c or cy1c <= cy0c:
                continue
            overlap_patch = others[cy0c:cy1c, cx0c:cx1c]
            cand_fill_mask[cy0c:cy1c, cx0c:cx1c] |= (1 - overlap_patch)
            black_mask[cy0c:cy1c, cx0c:cx1c] |= overlap_patch

    cand_fill[cand_fill_mask > 0] = orange
    # 候选区橙色叠 30% (保留原图纹理)
    mask3 = (cand_fill_mask > 0)[:, :, None]
    vis = np.where(mask3, (vis * 0.7 + cand_fill * 0.3).astype(np.uint8), vis)
    # 被其它 L1 覆盖的部分直接黑
    vis[black_mask > 0] = black

    # 第 2 遍: 画 L1 绿框 + 序号
    for idx, b in enumerate(l1s_sorted):
        x, y, w, h = b[:4]
        cv2.rectangle(vis, (x, y), (x + w, y + h), (0, 220, 0), 2)
        cv2.putText(vis, str(idx), (x + 2, y + 18),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.55, (0, 220, 0), 1,
                    cv2.LINE_AA)

    # 第 3 遍: 画候选框外边 (细橙线) + 4 个角点标记
    for b in l1s_sorted:
        x, y, w, h = b[:4]
        corners = [(x, y), (x + w, y), (x, y + h), (x + w, y + h)]
        for (cx, cy), (cx0, cy0, cx1, cy1) in zip(corners, corner_candidates(b)):
            cx0c, cy0c = max(0, cx0), max(0, cy0)
            cx1c, cy1c = min(W, cx1), min(H, cy1)
            if cx1c <= cx0c or cy1c <= cy0c:
                continue
            cv2.rectangle(vis, (cx0c, cy0c), (cx1c - 1, cy1c - 1),
                          (30, 90, 220), 1)
            cv2.circle(vis, (cx, cy), 3, (0, 255, 255), -1)

    src_path = Path(src)
    src_dir = src_path.parent   # 输出挨着源图, 不散在项目根
    src_stem = src_path.stem
    out_path = src_dir / f"_l2_corner_cand_{src_stem}.png"
    cv2.imwrite(str(out_path), vis)
    print(f"saved -> {out_path}")

    # 同时写一张"仅候选区可用像素"的裸图, 方便下一步模板匹配调试
    bare = img.copy()
    bare[cand_fill_mask == 0] = 40        # 候选区外 → 深灰
    bare[black_mask > 0] = 0              # 被其它 L1 覆盖 → 黑
    bare_path = src_dir / f"_l2_corner_masked_{src_stem}.png"
    cv2.imwrite(str(bare_path), bare)
    print(f"saved -> {bare_path}")


if __name__ == "__main__":
    src = sys.argv[1] if len(sys.argv) > 1 else "raw/test_000/step_032.png"
    main(src)
