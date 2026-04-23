"""第一步: 只定 L2 位置, 不管是什么物品.
思路:
  - L1 区域 = 不可见 (给 L1 让位)
  - 候选 L2 位置 = L1 中心 ± (35,35) 四对角 + 小抖动
  - 每个候选 70x70 里, 可见部分 = 非 L1 区域
    - 如果真是 L2 位置, 可见部分几乎全是黑色 (L2 填色图标 + 瓦片描边)
    - 如果不是, 可见部分会碰到背景绿 (=dbg 里的白)
    - score = (可见区域内黑像素比例)
  - 阈值 + NMS
"""
import os
import sys
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, find_tile_bboxes, _get_font

ICON = 70
JITTER = 4
STEP = 2
SCORE_MIN = 0.85          # 可见区域黑比例下限
MIN_VISIBLE = 600         # 可见像素最少 (太少 = L1 盖太严, 不算)
NMS_DIST = 40


def build_l1_mask(bboxes, H, W, pad=3):
    m = np.zeros((H, W), dtype=np.uint8)
    for (x, y, w, h, _k) in bboxes:
        x0, y0 = max(0, x - pad), max(0, y - pad)
        x1, y1 = min(W, x + w + pad), min(H, y + h + pad)
        m[y0:y1, x0:x1] = 1
    return m


def observed_mask(dbg_path, H, W):
    bw = cv2.imread(dbg_path, cv2.IMREAD_GRAYSCALE)
    m = (bw < 128).astype(np.uint8)
    m[:int(H * 0.18), :] = 0
    m[int(H * 0.72):, :] = 0
    m[:, :int(W * 0.05)] = 0
    m[:, int(W * 0.95):] = 0
    return m


def score_box(obs, l1m, x, y, H, W):
    if x < 0 or y < 0 or x + ICON > W or y + ICON > H:
        return 0.0, 0
    l1_box = l1m[y:y+ICON, x:x+ICON]
    visible = (l1_box == 0)
    n_vis = int(visible.sum())
    if n_vis < MIN_VISIBLE:
        return 0.0, n_vis
    obs_box = obs[y:y+ICON, x:x+ICON]
    n_black = int((obs_box[visible] > 0).sum())
    return n_black / n_vis, n_vis


def enumerate_candidates(bright):
    out = []
    for (x, y, w, h, _k) in bright:
        cx, cy = x + w // 2, y + h // 2
        for (dx, dy) in [(-ICON, -ICON), (0, -ICON), (-ICON, 0), (0, 0)]:
            out.append((cx + dx, cy + dy))
    return list({(lx, ly) for (lx, ly) in out})


def nms(cands, dist=NMS_DIST):
    cands = sorted(cands, key=lambda c: -c["score"])
    kept = []
    for c in cands:
        ok = True
        cx, cy = c["x"] + ICON // 2, c["y"] + ICON // 2
        for k in kept:
            kcx, kcy = k["x"] + ICON // 2, k["y"] + ICON // 2
            if abs(cx - kcx) < dist and abs(cy - kcy) < dist:
                ok = False; break
        if ok:
            kept.append(c)
    return kept


def main(src="raw/test_004/step_050.png", dbg="_dbg_green.png", thresh=SCORE_MIN):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    bright = [b for b in bright if b[2] <= 85 and b[3] <= 85]
    print(f"image {W}x{H}  L1 count = {len(bright)}  thresh={thresh}")

    l1m = build_l1_mask(bright, H, W)
    obs = observed_mask(dbg, H, W)

    base_pos = enumerate_candidates(bright)
    print(f"base candidate positions: {len(base_pos)}")

    hits = []
    for (bx, by) in base_pos:
        best = {"score": 0.0, "x": bx, "y": by, "vis": 0}
        for dx in range(-JITTER, JITTER + 1, STEP):
            for dy in range(-JITTER, JITTER + 1, STEP):
                x, y = bx + dx, by + dy
                s, n_vis = score_box(obs, l1m, x, y, H, W)
                if s > best["score"]:
                    best = {"score": s, "x": x, "y": y, "vis": n_vis}
        if best["score"] >= thresh:
            hits.append(best)
    print(f"raw hits (score >= {thresh}): {len(hits)}")

    final = nms(hits)
    print(f"after NMS (dist<{NMS_DIST}): {len(final)}")

    final.sort(key=lambda c: ((c["y"] + ICON // 2) // 20, c["x"]))
    for i, c in enumerate(final):
        print(f"  #{i:02d}  ({c['x']},{c['y']})  score={c['score']:.3f}  vis_px={c['vis']}")

    palette = [(230, 25, 75), (60, 180, 75), (255, 225, 25),
               (0, 130, 200), (245, 130, 48), (145, 30, 180),
               (70, 240, 240), (240, 50, 230), (210, 245, 60),
               (250, 190, 190), (0, 128, 128), (220, 190, 255),
               (170, 110, 40), (255, 250, 200), (128, 0, 0), (170, 255, 195)]
    pil = Image.fromarray(rgb)
    overlay = np.array(pil).copy()
    for rank, c in enumerate(final):
        color = palette[rank % len(palette)]
        x0, y0 = max(0, c["x"]), max(0, c["y"])
        x1, y1 = min(W, c["x"] + ICON), min(H, c["y"] + ICON)
        overlay[y0:y1, x0:x1] = np.array(color, dtype=np.uint8)
    blended = cv2.addWeighted(overlay, 0.40, np.array(pil), 0.60, 0)
    pil = Image.fromarray(blended)
    draw = ImageDraw.Draw(pil)
    font = _get_font(18)

    for (x, y, w, h, _k) in bright:
        draw.rectangle([x, y, x + w, y + h], outline=(50, 80, 220), width=2)
    for rank, c in enumerate(final):
        color = palette[rank % len(palette)]
        dark = tuple(int(v * 0.5) for v in color)
        draw.rectangle([c["x"], c["y"], c["x"] + ICON, c["y"] + ICON], outline=dark, width=3)
        label = f"{rank} {c['score']:.2f}"
        tx, ty = c["x"] + 2, c["y"] + 2
        try:
            l, t, r, b = draw.textbbox((tx, ty), label, font=font)
            draw.rectangle([l - 2, t - 2, r + 2, b + 2], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), label, fill=dark, font=font)

    tag = f"t{int(thresh*100):02d}"
    out = f"_l2loc_{tag}_step_050.png"
    cv2.imwrite(out, cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR))
    img = cv2.imread(out)
    crop = img[int(H * 0.10):int(H * 0.72), int(W * 0.05):int(W * 0.98)]
    crop_out = f"_l2loc_{tag}_step_050_crop.png"
    cv2.imwrite(crop_out, crop)
    print(f"-> {out}")
    print(f"-> {crop_out}")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    src = sys.argv[1] if len(sys.argv) > 1 else "raw/test_004/step_050.png"
    th = float(sys.argv[2]) if len(sys.argv) > 2 else SCORE_MIN
    main(src, thresh=th)
