"""把 _detect_l2 的结果按不相邻贪心分批, 每批一张图, 全局编号, 便于人工挑错。

用法: python _batch_view.py raw/test_004/step_050.png [n_batches=4]
"""
import os
import sys
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, find_tile_bboxes, _get_font
from _detect_l2 import (
    ICON, PITCH, load_occluded_template, edge_band_means,
    gen_l2_candidates, overlap_with_bright, score_candidate,
)


ADJ_DIST = int(PITCH * 1.3)   # 中心距 <= 这个, 视为相邻 (同批忌讳)


def greedy_color(positions, adj_dist=ADJ_DIST):
    """贪心分批, 每批保证无两两相邻."""
    centers = [(x + ICON // 2, y + ICON // 2) for (x, y) in positions]
    batch = [-1] * len(positions)
    # 先按 y 再 x 顺序处理
    order = sorted(range(len(positions)), key=lambda i: (centers[i][1], centers[i][0]))
    for idx in order:
        used = set()
        cx, cy = centers[idx]
        for j, (ox, oy) in enumerate(centers):
            if j == idx or batch[j] == -1:
                continue
            if abs(ox - cx) <= adj_dist and abs(oy - cy) <= adj_dist:
                used.add(batch[j])
        b = 0
        while b in used:
            b += 1
        batch[idx] = b
    return batch


def render_batch(rgb, bright, kept, batch_ids, target_batch, out_path):
    overlay = rgb.copy()
    color = np.array([255, 60, 60], dtype=np.uint8)
    for (x, y, _r), b in zip(kept, batch_ids):
        if b == target_batch:
            overlay[y:y+ICON, x:x+ICON] = color
    alpha = 0.45
    blended = cv2.addWeighted(overlay, alpha, rgb, 1 - alpha, 0)

    pil = Image.fromarray(blended)
    draw = ImageDraw.Draw(pil)
    # 第一层始终画细线 (浅蓝), 不填色, 作为参考骨架
    for (x, y, w, h, _k) in bright:
        if w > 85 or h > 85:
            continue
        draw.rectangle([x, y, x + w, y + h], outline=(50, 80, 220), width=2)
    # 当前批: 粗红框 + 大编号
    font = _get_font(22)
    for i, ((x, y, _r), b) in enumerate(zip(kept, batch_ids)):
        if b != target_batch:
            continue
        draw.rectangle([x, y, x + ICON, y + ICON], outline=(180, 0, 0), width=3)
        label = f"{i}"
        tx, ty = x + 4, y + 4
        try:
            l, t, r, b2 = draw.textbbox((tx, ty), label, font=font)
            draw.rectangle([l - 2, t - 2, r + 2, b2 + 2], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), label, fill=(180, 0, 0), font=font)

    vis_bgr = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
    ok, buf = cv2.imencode(".png", vis_bgr)
    with open(out_path, "wb") as f:
        f.write(buf.tobytes())


def main(src, n_batches=None):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    tpl_occ = load_occluded_template()
    tpl_edges = edge_band_means(tpl_occ)
    cands = gen_l2_candidates(bright, W, H)
    cands = [(x, y) for (x, y) in cands if not overlap_with_bright(x, y, bright)]

    kept_raw = []
    for (x, y) in cands:
        r = score_candidate(rgb, x, y, tpl_edges)
        if r["keep"]:
            kept_raw.append((x, y, r))

    def edge_sum(r):
        return sum(r["edges"].values())
    kept_raw.sort(key=lambda k: edge_sum(k[2]))
    kept = []
    for (x, y, r) in kept_raw:
        cx, cy = x + ICON // 2, y + ICON // 2
        dup = False
        for (kx, ky, _kr) in kept:
            kcx, kcy = kx + ICON // 2, ky + ICON // 2
            if abs(cx - kcx) <= PITCH // 2 and abs(cy - kcy) <= PITCH // 2:
                dup = True; break
        if not dup:
            kept.append((x, y, r))
    # 最终按阅读顺序重排, 编号也按阅读顺序
    kept.sort(key=lambda k: (k[1] // 20, k[0]))

    positions = [(x, y) for (x, y, _r) in kept]
    batch_ids = greedy_color(positions)
    total = len(kept)
    n_bat = max(batch_ids) + 1
    print(f"layer-2 total: {total}  batches: {n_bat}")
    for b in range(n_bat):
        ids_in_b = [i for i, bb in enumerate(batch_ids) if bb == b]
        print(f"  batch {b}: {len(ids_in_b)} tiles -> "
              f"ids {ids_in_b[:8]}{'...' if len(ids_in_b) > 8 else ''}")

    # 汇总坐标表, 便于你用编号对位置
    print("\n编号 -> (x, y):")
    for i, (x, y, _r) in enumerate(kept):
        print(f"  #{i:02d}  ({x},{y})  batch={batch_ids[i]}")

    base = os.path.splitext(os.path.basename(src))[0]
    for b in range(n_bat):
        out = f"_l2_batch{b}_{base}.png"
        render_batch(rgb, bright, kept, batch_ids, b, out)
        # 同时输出板面 crop
        img = cv2.imread(out)
        crop = img[int(H * 0.10):int(H * 0.72), int(W * 0.05):int(W * 0.98)]
        cv2.imwrite(f"_l2_batch{b}_crop.png", crop)
        print(f"-> {out}")


if __name__ == "__main__":
    src = sys.argv[1]
    main(src)
