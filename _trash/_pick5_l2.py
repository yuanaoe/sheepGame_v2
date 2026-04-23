"""按 _locate_l2.py 的算法先定位所有 L2 候选, 再挑 5 个按分排序 + 不相邻,
在原图上用 5 种颜色实心填充.
"""
import os
import sys
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, find_tile_bboxes, _get_font
from _locate_l2 import (
    ICON, JITTER, STEP, MIN_VISIBLE, NMS_DIST,
    build_l1_mask, observed_mask, score_box, enumerate_candidates, nms,
)

THRESH = 0.70
PICK_K = 5
ADJ_DIST = int(ICON * 1.2)   # 挑选时"不相邻"门槛 (中心距)


def main(src="raw/test_004/step_050.png", dbg="_dbg_green.png"):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    bright = [b for b in bright if b[2] <= 85 and b[3] <= 85]

    l1m = build_l1_mask(bright, H, W)
    obs = observed_mask(dbg, H, W)

    base_pos = enumerate_candidates(bright)
    hits = []
    for (bx, by) in base_pos:
        best = {"score": 0.0, "x": bx, "y": by, "vis": 0}
        for dx in range(-JITTER, JITTER + 1, STEP):
            for dy in range(-JITTER, JITTER + 1, STEP):
                x, y = bx + dx, by + dy
                s, n_vis = score_box(obs, l1m, x, y, H, W)
                if s > best["score"]:
                    best = {"score": s, "x": x, "y": y, "vis": n_vis}
        if best["score"] >= THRESH:
            hits.append(best)

    all_l2 = nms(hits)
    all_l2.sort(key=lambda c: -c["score"])
    print(f"全部 L2 候选 (thresh={THRESH}): {len(all_l2)}")

    # 挑 5 个不相邻, 按分优先
    picks = []
    for c in all_l2:
        if len(picks) >= PICK_K:
            break
        cx, cy = c["x"] + ICON // 2, c["y"] + ICON // 2
        ok = True
        for p in picks:
            px, py = p["x"] + ICON // 2, p["y"] + ICON // 2
            if abs(cx - px) <= ADJ_DIST and abs(cy - py) <= ADJ_DIST:
                ok = False
                break
        if ok:
            picks.append(c)
    print(f"挑选 5 个不相邻:")
    for i, p in enumerate(picks):
        print(f"  #{i}  ({p['x']},{p['y']})  score={p['score']:.3f}")

    # 纯色实心填充
    palette = [
        (230, 25, 75),    # 红
        (60, 180, 75),    # 绿
        (255, 225, 25),   # 黄
        (0, 130, 200),    # 蓝
        (245, 130, 48),   # 橙
    ]

    img = rgb.copy()
    for rank, c in enumerate(picks):
        color = palette[rank]
        x0, y0 = max(0, c["x"]), max(0, c["y"])
        x1, y1 = min(W, c["x"] + ICON), min(H, c["y"] + ICON)
        img[y0:y1, x0:x1] = np.array(color, dtype=np.uint8)

    # L1 蓝色骨架 + 编号
    pil = Image.fromarray(img)
    draw = ImageDraw.Draw(pil)
    font = _get_font(28)
    for (x, y, w, h, _k) in bright:
        draw.rectangle([x, y, x + w, y + h], outline=(50, 80, 220), width=2)
    for rank, c in enumerate(picks):
        color = palette[rank]
        dark = tuple(int(v * 0.4) for v in color)
        draw.rectangle([c["x"], c["y"], c["x"] + ICON, c["y"] + ICON], outline=dark, width=3)
        label = f"{rank}"
        tx, ty = c["x"] + 6, c["y"] + 4
        try:
            l, t, r, b = draw.textbbox((tx, ty), label, font=font)
            draw.rectangle([l - 2, t - 2, r + 2, b + 2], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), label, fill=dark, font=font)

    out = "_pick5_l2_step_050.png"
    cv2.imwrite(out, cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR))
    bgr_out = cv2.imread(out)
    crop = bgr_out[int(H * 0.10):int(H * 0.72), int(W * 0.05):int(W * 0.98)]
    cv2.imwrite("_pick5_l2_step_050_crop.png", crop)
    print(f"-> {out}")
    print(f"-> _pick5_l2_step_050_crop.png")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
