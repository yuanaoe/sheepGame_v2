"""边缘扫描定位 L2: 对每张 L1 的 4 条边分半扫描, 从"哪两半都碰到瓦片"反推 L2 对角位置。

用法: python _detect_l2_v3.py raw/test_004/step_050.png [n_show=5]
"""
import os
import sys
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, find_tile_bboxes, _get_font

ICON = 70
SCAN_DEPTH = 12
MARGIN = 3
HALF_TILE_THRESH = 0.40   # 半边"非绿像素比"需 ≥ 此, 且绿占比 < 50% 才算撞瓦片
ADJ_DIST = int(ICON * 1.5)  # 不相邻挑选时的中心距门槛


def classify_pixel_mask(hsv):
    """5 类:
      green   - 板面绿
      l1_face - 亮面 L1 (V>215, 非绿)
      icon    - L2 图标像素 (非绿非 l1_face 且饱和度高 S≥100)
      l2face  - L2 空白面 (V∈[110,195] ∧ S<100 非绿非 l1_face)
      other   - 深层阴影 / 瓦片描边 / 过暗
    """
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    green = (h >= 40) & (h <= 52) & (s > 80) & (v > 200)
    l1_face = (v > 215) & ~green
    not_base = ~green & ~l1_face
    icon = (s >= 100) & not_base
    l2face = (v >= 110) & (v <= 195) & (s < 100) & not_base
    out = np.full(hsv.shape[:2], "other", dtype=object)
    out[l2face] = "l2face"
    out[icon]   = "icon"
    out[l1_face] = "l1"
    out[green] = "green"
    return out


def scan_edges(hsv, x, y, w, h, depth=SCAN_DEPTH, margin=MARGIN):
    H, W = hsv.shape[:2]
    out = {}
    y0, y1 = max(0, y - margin - depth), max(0, y - margin)
    if y0 < y1: out["top"] = classify_pixel_mask(hsv[y0:y1, x:x+w])
    yb0, yb1 = min(H, y + h + margin), min(H, y + h + margin + depth)
    if yb0 < yb1: out["bot"] = classify_pixel_mask(hsv[yb0:yb1, x:x+w])
    xl0, xl1 = max(0, x - margin - depth), max(0, x - margin)
    if xl0 < xl1: out["left"] = classify_pixel_mask(hsv[y:y+h, xl0:xl1]).T
    xr0, xr1 = min(W, x + w + margin), min(W, x + w + margin + depth)
    if xr0 < xr1: out["right"] = classify_pixel_mask(hsv[y:y+h, xr0:xr1]).T
    return out


ICON_MIN_FRAC = 0.10     # 必须: 图标占比门槛 (真 L2 的签名)
GREEN_MAX_FRAC = 0.50


def half_is_l2(cnt):
    t = cnt["total"]
    if cnt["green"] >= GREEN_MAX_FRAC * t:
        return False
    if cnt["l1"] >= 0.30 * t:
        return False
    # 强制: 必须含图标像素, 排除"纯空白面+描边"的边缘堆叠误报
    return cnt["icon"] >= ICON_MIN_FRAC * t


def summarize(edge_cat):
    d, length = edge_cat.shape
    half = length // 2
    res = {}
    for name, a in (("first", edge_cat[:, :half]), ("second", edge_cat[:, half:])):
        cnt = {k: int((a == k).sum()) for k in ("green", "l1", "l2face", "icon", "other")}
        cnt["total"] = a.size
        res[name] = cnt
    return res


L2_VISIBLE_GREEN_MAX_FRAC = 0.20   # 推出框内可见 3/4 区域绿占比上限


def verify_l2_box(hsv, lx, ly, l1_x, l1_y, l1_w, l1_h):
    """推出的 L2 70x70 框内扣掉 L1 覆盖区后的可见像素, 必须大部分是瓦片 (非绿)."""
    H, W = hsv.shape[:2]
    bx0, by0 = max(0, lx), max(0, ly)
    bx1, by1 = min(W, lx + ICON), min(H, ly + ICON)
    if bx0 >= bx1 or by0 >= by1:
        return False
    patch = hsv[by0:by1, bx0:bx1]
    cat = classify_pixel_mask(patch)

    # 计算 L1 和 L2 在本地坐标下的重叠 mask, 排除重叠
    ox0 = max(bx0, l1_x) - bx0
    oy0 = max(by0, l1_y) - by0
    ox1 = min(bx1, l1_x + l1_w) - bx0
    oy1 = min(by1, l1_y + l1_h) - by0
    visible = np.ones(patch.shape[:2], dtype=bool)
    if ox0 < ox1 and oy0 < oy1:
        visible[oy0:oy1, ox0:ox1] = False

    vis_cat = cat[visible]
    total = vis_cat.size
    if total == 0:
        return False
    green = int((vis_cat == "green").sum())
    if green / total > L2_VISIBLE_GREEN_MAX_FRAC:
        return False
    return True


def corners_of_tile(hsv, x, y, w, h):
    edges = scan_edges(hsv, x, y, w, h)
    touched = {}
    for name in ("top", "bot", "left", "right"):
        if name not in edges:
            touched[name] = {"first": False, "second": False}
            continue
        s = summarize(edges[name])
        touched[name] = {"first": half_is_l2(s["first"]), "second": half_is_l2(s["second"])}
    cx, cy = x + w // 2, y + h // 2
    candidates = []
    if touched["top"]["first"] and touched["left"]["first"]:
        candidates.append(("tl", cx - ICON, cy - ICON))
    if touched["top"]["second"] and touched["right"]["first"]:
        candidates.append(("tr", cx,        cy - ICON))
    if touched["bot"]["first"] and touched["left"]["second"]:
        candidates.append(("bl", cx - ICON, cy))
    if touched["bot"]["second"] and touched["right"]["second"]:
        candidates.append(("br", cx,        cy))

    # 逐个验证: 推出框内可见部分不能大片绿
    verified = []
    for (tag, lx, ly) in candidates:
        if verify_l2_box(hsv, lx, ly, x, y, w, h):
            verified.append((tag, lx, ly))
    return verified


def dedup(cands, dist=ICON // 2):
    """合并中心距 < dist 的候选."""
    kept = []
    for (tag, x, y, parent_idx) in cands:
        cx, cy = x + ICON // 2, y + ICON // 2
        dup = False
        for (t2, kx, ky, _) in kept:
            kcx, kcy = kx + ICON // 2, ky + ICON // 2
            if abs(cx - kcx) < dist and abs(cy - kcy) < dist:
                dup = True; break
        if not dup:
            kept.append((tag, x, y, parent_idx))
    return kept


def greedy_non_adjacent(positions, k, adj_dist=ADJ_DIST):
    """从 positions 里挑 k 个两两不相邻 (中心距 > adj_dist) 的, 按阅读顺序优先."""
    centers = [(x + ICON // 2, y + ICON // 2) for (_t, x, y, _p) in positions]
    order = sorted(range(len(positions)), key=lambda i: (centers[i][1] // 20, centers[i][0]))
    pick = []
    for idx in order:
        if len(pick) >= k:
            break
        cx, cy = centers[idx]
        ok = True
        for j in pick:
            px, py = centers[j]
            if abs(cx - px) <= adj_dist and abs(cy - py) <= adj_dist:
                ok = False; break
        if ok:
            pick.append(idx)
    return pick


def main(src, n_show=5):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    bright = [b for b in bright if b[2] <= 85 and b[3] <= 85]
    bright.sort(key=lambda b: (b[1] // 20, b[0]))
    print(f"image {W}x{H}  L1 count = {len(bright)}")

    all_cands = []
    for i, (x, y, w, h, _k) in enumerate(bright):
        corners = corners_of_tile(hsv, x, y, w, h)
        for (tag, lx, ly) in corners:
            if lx < 0 or ly < 0 or lx + ICON > W or ly + ICON > H:
                continue
            all_cands.append((tag, lx, ly, i))
    print(f"raw candidates (4 corners × L1, 边界内): {len(all_cands)}")

    kept = dedup(all_cands)
    print(f"dedup 后: {len(kept)}")

    # 按阅读顺序
    kept.sort(key=lambda c: ((c[2] + ICON//2) // 20, c[1]))
    for i, (tag, x, y, p) in enumerate(kept):
        print(f"  #{i:02d}  {tag}  ({x},{y})  parent L1 #{p}")

    # 挑 n_show 个不相邻
    pick_ids = greedy_non_adjacent(kept, n_show)
    print(f"\n挑 {len(pick_ids)} 个不相邻展示: {pick_ids}")

    palette = [(230, 25, 75), (60, 180, 75), (255, 225, 25),
               (0, 130, 200), (245, 130, 48), (145, 30, 180)]

    pil = Image.fromarray(rgb)
    draw = ImageDraw.Draw(pil)
    font = _get_font(22)

    # L1 细蓝骨架
    for i, (x, y, w, h, _k) in enumerate(bright):
        draw.rectangle([x, y, x + w, y + h], outline=(50, 80, 220), width=2)

    # 选中的 5 个 L2: 纯色填充 + 粗框 + 编号
    overlay = np.array(pil).copy()
    for rank, idx in enumerate(pick_ids):
        tag, x, y, p = kept[idx]
        c = palette[rank % len(palette)]
        overlay[y:y+ICON, x:x+ICON] = np.array(c, dtype=np.uint8)
    blended = cv2.addWeighted(overlay, 0.55, np.array(pil), 0.45, 0)
    pil = Image.fromarray(blended)
    draw = ImageDraw.Draw(pil)
    for i, (x, y, w, h, _k) in enumerate(bright):
        draw.rectangle([x, y, x + w, y + h], outline=(50, 80, 220), width=2)
    for rank, idx in enumerate(pick_ids):
        tag, x, y, p = kept[idx]
        c = palette[rank % len(palette)]
        dark = tuple(int(v * 0.45) for v in c)
        draw.rectangle([x, y, x + ICON, y + ICON], outline=dark, width=3)
        label = f"{rank}"
        tx, ty = x + 4, y + 4
        try:
            l, t, r, b = draw.textbbox((tx, ty), label, font=font)
            draw.rectangle([l - 2, t - 2, r + 2, b + 2], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), label, fill=dark, font=font)

    out = "_l2v3_step_050.png"
    cv2.imwrite(out, cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR))
    img = cv2.imread(out)
    crop = img[int(H * 0.10):int(H * 0.72), int(W * 0.05):int(W * 0.98)]
    out_crop = "_l2v3_step_050_crop.png"
    cv2.imwrite(out_crop, crop)
    print(f"\n-> {out}")
    print(f"-> {out_crop}")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    src = sys.argv[1] if len(sys.argv) > 1 else "raw/test_004/step_050.png"
    n = int(sys.argv[2]) if len(sys.argv) > 2 else 5
    main(src, n)
