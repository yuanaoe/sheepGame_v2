"""简化版 L2 检测: 部分形状模板匹配
流程 (用户建议):
  1) 找 L1 (已有 find_tile_bboxes)
  2) 把 L1 bbox 在 _dbg_green.png 里涂白 -> 剩下的黑斑 = L2+ 部分轮廓
  3) 为 templates/ 下每张物品图生成 70x70 二值剪影
  4) 枚举候选 L2 位置 = 每个 L1 中心 ± (35, 35) 四对角 + ±5 jitter
  5) 对每个候选位置试所有模板:
       expected_visible = T AND NOT(L1 mask at this box)
       IoU = (观察 AND expected) / (观察 OR expected)  只在可见像素里算
  6) 保留每个位置最佳模板, 分数 >= 阈值
  7) NMS: 距离过近的候选去重
"""
import os
import sys
from pathlib import Path
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, find_tile_bboxes, _get_font, _alpha_to_white

ICON = 70
TEMPLATE_DIR = "templates"
EXCLUDE = {"背景", "草"}   # 背景是瓦片面; 草是装饰 (板上的小草丛)

JITTER = 4                # 位置允许 ±JITTER 抖动
SCORE_MIN = 0.65          # (precision - contamination) 门槛
NMS_DIST = 30
FG_MIN_PX = 350           # 可见前景最小像素 (太少没法判)
CONTAM_WEIGHT = 1.0       # 污染项权重


def load_silhouettes(size=ICON):
    """把每个物品 PNG 转 70x70 二值剪影 (黑色前景 = True).
    规则: 非板面白 且 非透明 -> 前景像素"""
    sils = {}
    for p in sorted(Path(TEMPLATE_DIR).glob("*.png")):
        if p.stem in EXCLUDE:
            continue
        bgra = _imread_u(p)
        if bgra is None:
            continue
        # _alpha_to_white 会把透明当白; 我们要保留 alpha 信息
        if bgra.ndim == 3 and bgra.shape[2] == 4:
            alpha = bgra[:, :, 3]
        else:
            alpha = np.full(bgra.shape[:2], 255, dtype=np.uint8)
        bgr = _alpha_to_white(bgra)
        rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
        hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
        # 前景: alpha 不透明 AND (非近白背景). 近白 = S<25 AND V>230
        s, v = hsv[:, :, 1], hsv[:, :, 2]
        not_white = ~((s < 25) & (v > 230))
        fg = (alpha > 128) & not_white
        fg_img = fg.astype(np.uint8) * 255
        fg_img = cv2.resize(fg_img, (size, size), interpolation=cv2.INTER_AREA)
        sils[p.stem] = (fg_img > 128).astype(np.uint8)
    return sils


def build_l1_mask(bboxes, H, W, pad=3):
    m = np.zeros((H, W), dtype=np.uint8)
    for (x, y, w, h, _k) in bboxes:
        x0, y0 = max(0, x - pad), max(0, y - pad)
        x1, y1 = min(W, x + w + pad), min(H, y + h + pad)
        m[y0:y1, x0:x1] = 1
    return m


def observed_mask(dbg_path, H, W):
    """_dbg_green.png -> 黑像素=1 的 mask, UI 涂 0"""
    bw = cv2.imread(dbg_path, cv2.IMREAD_GRAYSCALE)
    m = (bw < 128).astype(np.uint8)
    m[:int(H * 0.18), :] = 0
    m[int(H * 0.72):, :] = 0
    m[:, :int(W * 0.05)] = 0
    m[:, int(W * 0.95):] = 0
    return m


def score_at(obs, l1m, tpl, x, y, H, W):
    """precision - contamination 打分.
    在 (x,y) 处 70x70 盒子里, 仅看非 L1 可见像素:
      fg_vis = tpl==1 AND 非L1    模板认为该有物品且可见
      bg_vis = tpl==0 AND 非L1    模板认为背景且可见
      a = obs 在 fg_vis 里的黑色占比  (希望高)
      b = obs 在 bg_vis 里的黑色占比  (希望低)
    score = a - CONTAM_WEIGHT * b
    """
    if x < 0 or y < 0 or x + ICON > W or y + ICON > H:
        return 0.0, 0
    obs_box = obs[y:y+ICON, x:x+ICON]
    l1_box = l1m[y:y+ICON, x:x+ICON]
    visible = (1 - l1_box).astype(bool)
    fg_vis = (tpl.astype(bool)) & visible
    bg_vis = (~tpl.astype(bool)) & visible
    n_fg = int(fg_vis.sum())
    n_bg = int(bg_vis.sum())
    if n_fg < FG_MIN_PX:
        return 0.0, n_fg
    a = float((obs_box.astype(bool) & fg_vis).sum()) / n_fg
    b = float((obs_box.astype(bool) & bg_vis).sum()) / max(1, n_bg)
    return a - CONTAM_WEIGHT * b, n_fg


def enumerate_candidates(bright):
    """候选 L2 左上角 = 每个 L1 中心 + 对角偏移. 取 L1 中心 = 其 bbox 中心"""
    out = []
    for (x, y, w, h, _k) in bright:
        cx, cy = x + w // 2, y + h // 2
        # 4 个对角 L2 (半径 ICON/2 到 ICON 之间都可能, 取标准 35)
        for (dx, dy) in [(-ICON, -ICON), (0, -ICON), (-ICON, 0), (0, 0)]:
            lx, ly = cx + dx, cy + dy
            out.append((lx, ly))
    # 去重 (相同 lx,ly)
    return list({(lx, ly) for (lx, ly) in out})


def nms(cands, dist=NMS_DIST):
    """按分数排序, 距离过近的去掉低分."""
    cands = sorted(cands, key=lambda c: -c["score"])
    kept = []
    for c in cands:
        ok = True
        cx, cy = c["x"] + ICON // 2, c["y"] + ICON // 2
        for k in kept:
            kcx, kcy = k["x"] + ICON // 2, k["y"] + ICON // 2
            if abs(cx - kcx) < dist and abs(cy - kcy) < dist:
                ok = False
                break
        if ok:
            kept.append(c)
    return kept


def main(src="raw/test_004/step_050.png", dbg="_dbg_green.png"):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    bright = [b for b in bright if b[2] <= 85 and b[3] <= 85]
    print(f"image {W}x{H}  L1 count = {len(bright)}")

    sils = load_silhouettes()
    print(f"loaded {len(sils)} silhouettes: {list(sils.keys())}")

    l1m = build_l1_mask(bright, H, W)
    obs = observed_mask(dbg, H, W)

    # 观察 mask 减去 L1 区域 (L1 区域的观察是 L1 图标轮廓, 跟 L2 无关)
    obs_no_l1 = obs & (1 - l1m)

    base_pos = enumerate_candidates(bright)
    print(f"base candidate positions: {len(base_pos)}")

    all_hits = []
    for (bx, by) in base_pos:
        # 在 ±JITTER 内搜最好得分
        best = {"score": 0.0, "label": None, "x": bx, "y": by, "expected": 0}
        for dx in range(-JITTER, JITTER + 1, 2):
            for dy in range(-JITTER, JITTER + 1, 2):
                x, y = bx + dx, by + dy
                for label, tpl in sils.items():
                    s, ev = score_at(obs_no_l1, l1m, tpl, x, y, H, W)
                    if s > best["score"]:
                        best = {"score": s, "label": label, "x": x, "y": y, "expected": ev}
        if best["score"] >= SCORE_MIN:
            all_hits.append(best)

    print(f"raw hits (score >= {SCORE_MIN}): {len(all_hits)}")

    final = nms(all_hits)
    print(f"after NMS (dist<{NMS_DIST}): {len(final)}")

    # 按阅读顺序
    final.sort(key=lambda c: ((c["y"] + ICON // 2) // 20, c["x"]))
    for i, c in enumerate(final):
        print(f"  #{i:02d}  {c['label']:<8s}  ({c['x']},{c['y']})  score={c['score']:.3f}  expected_px={c['expected']}")

    # 可视化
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
        label = f"{rank}:{c['label']} {c['score']:.2f}"
        tx, ty = c["x"] + 2, c["y"] + 2
        try:
            l, t, r, b = draw.textbbox((tx, ty), label, font=font)
            draw.rectangle([l - 2, t - 2, r + 2, b + 2], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), label, fill=dark, font=font)

    tag = f"t{int(SCORE_MIN*100):02d}"
    out = f"_l2match_{tag}_step_050.png"
    cv2.imwrite(out, cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR))
    img = cv2.imread(out)
    crop = img[int(H * 0.10):int(H * 0.72), int(W * 0.05):int(W * 0.98)]
    cv2.imwrite(f"_l2match_{tag}_step_050_crop.png", crop)
    print(f"-> {out}")
    print(f"-> _l2match_{tag}_step_050_crop.png")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    src = sys.argv[1] if len(sys.argv) > 1 else "raw/test_004/step_050.png"
    main(src)
