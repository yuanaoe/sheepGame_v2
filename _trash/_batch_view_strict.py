"""基于 _detect_l2_strict 的 47 候选做不相邻分批展示, 便于人工挑错。

用法: python _batch_view_strict.py raw/test_004/step_050.png
"""
import os
import sys
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, find_tile_bboxes, _get_font
from _detect_l2_strict import ICON, PITCH, gen_candidates, score_candidate


ADJ_DIST = int(PITCH * 1.3)
MAX_PER_BATCH = 5


def greedy_color(positions, adj_dist=ADJ_DIST, max_per_batch=MAX_PER_BATCH):
    """每批至多 max_per_batch 张, 且同批内互不相邻 (中心距 > adj_dist)."""
    centers = [(x + ICON // 2, y + ICON // 2) for (x, y) in positions]
    batch = [-1] * len(positions)
    batch_count = {}
    order = sorted(range(len(positions)), key=lambda i: (centers[i][1], centers[i][0]))
    for idx in order:
        cx, cy = centers[idx]
        forbidden = set()
        for j, (ox, oy) in enumerate(centers):
            if j == idx or batch[j] == -1:
                continue
            if abs(ox - cx) <= adj_dist and abs(oy - cy) <= adj_dist:
                forbidden.add(batch[j])
        b = 0
        while b in forbidden or batch_count.get(b, 0) >= max_per_batch:
            b += 1
        batch[idx] = b
        batch_count[b] = batch_count.get(b, 0) + 1
    return batch


def render_batch(rgb, bright, kept, batch_ids, target, out):
    H, W = rgb.shape[:2]
    overlay = rgb.copy()
    color = np.array([255, 60, 60], dtype=np.uint8)
    for (x, y, _r), b in zip(kept, batch_ids):
        if b == target:
            overlay[y:y+ICON, x:x+ICON] = color
    blended = cv2.addWeighted(overlay, 0.45, rgb, 0.55, 0)

    pil = Image.fromarray(blended)
    draw = ImageDraw.Draw(pil)
    for (x, y, w, h, _k) in bright:
        if w > 85 or h > 85:
            continue
        draw.rectangle([x, y, x+w, y+h], outline=(50, 80, 220), width=2)

    font = _get_font(22)
    for i, ((x, y, _r), b) in enumerate(zip(kept, batch_ids)):
        if b != target:
            continue
        draw.rectangle([x, y, x+ICON, y+ICON], outline=(180, 0, 0), width=3)
        label = f"{i}"
        tx, ty = x+4, y+4
        try:
            l, t, rr, bb = draw.textbbox((tx, ty), label, font=font)
            draw.rectangle([l-2, t-2, rr+2, bb+2], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), label, fill=(180, 0, 0), font=font)

    vis_bgr = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
    ok, buf = cv2.imencode(".png", vis_bgr)
    with open(out, "wb") as f:
        f.write(buf.tobytes())

    img = cv2.imread(out)
    crop = img[int(H*0.10):int(H*0.72), int(W*0.05):int(W*0.98)]
    cv2.imwrite(out.replace(".png", "_crop.png"), crop)


def main(src):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]
    bright = find_tile_bboxes(rgb)
    cands = gen_candidates(bright, W, H)

    kept_raw = []
    for (x, y) in cands:
        r = score_candidate(rgb, x, y, bright)
        if r["keep"]:
            kept_raw.append((x, y, r))

    # PITCH/2 去重
    kept_raw.sort(key=lambda k: -k[2].get("v_med", 0))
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
    kept.sort(key=lambda k: (k[1] // 20, k[0]))

    positions = [(x, y) for (x, y, _r) in kept]
    batch_ids = greedy_color(positions)
    n_bat = max(batch_ids) + 1
    print(f"strict kept: {len(kept)}  batches: {n_bat}")
    for b in range(n_bat):
        ids = [i for i, bb in enumerate(batch_ids) if bb == b]
        print(f"  batch {b}: {len(ids)} tiles -> ids {ids}")

    base = os.path.splitext(os.path.basename(src))[0]
    for b in range(n_bat):
        out = f"_l2s_batch{b}_{base}.png"
        render_batch(rgb, bright, kept, batch_ids, b, out)
        print(f"-> {out}  (+ _crop 版)")


if __name__ == "__main__":
    main(sys.argv[1])
