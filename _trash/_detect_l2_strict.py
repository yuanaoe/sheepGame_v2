"""严格定义的第二层检测:
  layer-2 = 被某张 layer-1 直接压在身上、但还有部分边露出来的瓦片

规则:
  1) 候选 = 每张 layer-1 在 8 邻域 ±pitch 的位置 (70x70 bbox)
  2) 必须与 >=1 张 layer-1 有 20%~80% 重叠 (部分压, 不是全覆盖, 不是全露出)
  3) 候选的"露出部分" (不被任何 layer-1 覆盖) 像素:
       - 排除绿色板面后, V 中位数 ∈ [135, 175]  (layer-2 亮度档)
       - 非绿非覆盖像素数必须 >= 10% (排除纯夹缝)
  4) 边缘对比: 露出区域与 "遮挡后 背景.png" 颜色分布对账

用法: python _detect_l2_strict.py raw/test_004/step_050.png [out.png]
"""
import os
import sys
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, _alpha_to_white, find_tile_bboxes, _get_font


ICON = 70
PITCH = 37
# 候选必须与"单张 layer-1"的重叠比例 (不是所有 layer-1 之和)
SINGLE_OVERLAP_RANGE = (0.35, 0.60)
# 总重叠 (防止候选被多张 layer-1 完全盖住)
TOTAL_OVERLAP_MAX = 0.65
# 露出部分 V 中位数必须在此区间 (layer-2 档)
VISIBLE_V_RANGE = (135, 178)
# 露出且非绿像素占比门槛
MIN_VISIBLE_NONGREEN_FRAC = 0.15


def load_occluded_template_rgb():
    bg = _imread_u("templates/背景.png")
    bg_rgb = cv2.cvtColor(_alpha_to_white(bg), cv2.COLOR_BGR2RGB)
    tpl = cv2.resize(bg_rgb, (ICON, ICON), interpolation=cv2.INTER_AREA)
    hsv = cv2.cvtColor(tpl, cv2.COLOR_RGB2HSV).astype(np.float32)
    hsv[:, :, 1] *= 0.4
    hsv[:, :, 2] *= 0.7
    hsv = np.clip(hsv, 0, 255).astype(np.uint8)
    return cv2.cvtColor(hsv, cv2.COLOR_HSV2RGB)


def build_cover_mask(x, y, bright):
    """局部坐标系内, 覆盖 mask + (max_single_overlap_frac, total_overlap_frac, n_overlap_tiles)."""
    m = np.zeros((ICON, ICON), dtype=bool)
    max_single = 0.0
    n_over = 0
    for (bx, by, bw, bh, _k) in bright:
        if bw > 85 or bh > 85:
            continue
        ix0 = max(0, bx - x)
        iy0 = max(0, by - y)
        ix1 = min(ICON, bx + bw - x)
        iy1 = min(ICON, by + bh - y)
        if ix0 < ix1 and iy0 < iy1:
            m[iy0:iy1, ix0:ix1] = True
            single = (ix1-ix0)*(iy1-iy0) / (ICON*ICON)
            if single > max_single:
                max_single = single
            n_over += 1
    total = m.sum() / (ICON * ICON)
    return m, max_single, total, n_over


def score_candidate(rgb, x, y, bright):
    patch = rgb[y:y+ICON, x:x+ICON]
    covered, max_single, total, n_over = build_cover_mask(x, y, bright)
    if not (SINGLE_OVERLAP_RANGE[0] <= max_single <= SINGLE_OVERLAP_RANGE[1]):
        return {"keep": False,
                "reason": f"single_overlap {max_single:.2f} out of range",
                "max_single": max_single, "total": total}
    if total > TOTAL_OVERLAP_MAX:
        return {"keep": False,
                "reason": f"total_overlap {total:.2f} too high",
                "max_single": max_single, "total": total}

    hsv = cv2.cvtColor(patch, cv2.COLOR_RGB2HSV)
    green_local = ((hsv[:, :, 0] >= 40) & (hsv[:, :, 0] <= 52)
                   & (hsv[:, :, 1] > 80) & (hsv[:, :, 2] > 200))
    visible = ~covered
    visible_nongreen = visible & ~green_local
    n_vng = int(visible_nongreen.sum())
    vng_frac = n_vng / (ICON * ICON)
    if vng_frac < MIN_VISIBLE_NONGREEN_FRAC:
        return {"keep": False, "reason": f"visible_nongreen_frac {vng_frac:.2f}<thresh",
                "max_single": max_single, "total": total, "vng_frac": vng_frac}

    v_med = float(np.median(hsv[:, :, 2][visible_nongreen]))
    s_med = float(np.median(hsv[:, :, 1][visible_nongreen]))
    v_ok = VISIBLE_V_RANGE[0] <= v_med <= VISIBLE_V_RANGE[1]
    return {
        "keep": v_ok,
        "reason": "" if v_ok else f"v_med {v_med:.0f} outside {VISIBLE_V_RANGE}",
        "max_single": max_single,
        "total": total,
        "vng_frac": vng_frac,
        "v_med": v_med,
        "s_med": s_med,
    }


def gen_candidates(bright, W, H):
    seen = set()
    cands = []
    for (bx, by, bw, bh, _k) in bright:
        if bw > 85 or bh > 85:
            continue
        cx, cy = bx + bw // 2, by + bh // 2
        for (dx, dy) in [(-PITCH, 0), (PITCH, 0), (0, -PITCH), (0, PITCH),
                         (-PITCH, -PITCH), (PITCH, -PITCH),
                         (-PITCH, PITCH), (PITCH, PITCH)]:
            nx = cx + dx - ICON // 2
            ny = cy + dy - ICON // 2
            if nx < 0 or ny < 0 or nx + ICON >= W or ny + ICON >= H:
                continue
            if (nx, ny) in seen:
                continue
            seen.add((nx, ny))
            cands.append((nx, ny))
    return cands


def main(src, out=None):
    out = out or "_l2s_" + os.path.basename(src)
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    cands = gen_candidates(bright, W, H)
    print(f"image {W}x{H}  bright {len(bright)}  candidates {len(cands)}")

    kept_raw = []
    stats_log = {"overlap_fail": 0, "vng_fail": 0, "v_fail": 0, "kept": 0}
    for (x, y) in cands:
        r = score_candidate(rgb, x, y, bright)
        if not r["keep"]:
            reason = r.get("reason", "")
            if "overlap" in reason:
                stats_log["overlap_fail"] += 1
            elif "visible_nongreen" in reason:
                stats_log["vng_fail"] += 1
            elif "v_med" in reason:
                stats_log["v_fail"] += 1
        else:
            stats_log["kept"] += 1
            kept_raw.append((x, y, r))
    print(f"fails: overlap={stats_log['overlap_fail']}  "
          f"visible_nongreen={stats_log['vng_fail']}  "
          f"v={stats_log['v_fail']}   kept_raw={stats_log['kept']}")

    # 去重: 中心距 < PITCH/2
    kept_raw.sort(key=lambda k: -k[2].get("v_med", 0))  # 按 V 接近 155 的顺序... 实际上随便排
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

    print(f"\nlayer-2 (严格) 去重后保留: {len(kept)}")
    kept.sort(key=lambda k: (k[1] // 20, k[0]))
    for i, (x, y, r) in enumerate(kept):
        print(f"  #{i:02d}  ({x},{y})  max_single={r['max_single']:.2f}  "
              f"total={r['total']:.2f}  v_med={r['v_med']:.0f}  "
              f"s_med={r['s_med']:.0f}  vng_frac={r['vng_frac']:.2f}")

    # 可视化
    palette = [
        (230,  25,  75), (60, 180,  75), (255, 225,  25), (  0, 130, 200),
        (245, 130,  48), (145,  30, 180), ( 70, 240, 240), (240,  50, 230),
        (210, 245,  60), (250, 190, 190), (  0, 128, 128), (220, 190, 255),
        (170, 110,  40), (255, 250, 200), (128,   0,   0), (170, 255, 195),
    ]
    overlay = rgb.copy()
    for i, (x, y, _r) in enumerate(kept):
        overlay[y:y+ICON, x:x+ICON] = np.array(palette[i % len(palette)],
                                               dtype=np.uint8)
    blended = cv2.addWeighted(overlay, 0.5, rgb, 0.5, 0)

    pil = Image.fromarray(blended)
    draw = ImageDraw.Draw(pil)
    font = _get_font(20)
    # layer-1 薄蓝线参考骨架
    for (x, y, w, h, _k) in bright:
        if w > 85 or h > 85:
            continue
        draw.rectangle([x, y, x+w, y+h], outline=(50, 80, 220), width=2)
    for i, (x, y, _r) in enumerate(kept):
        c = palette[i % len(palette)]
        dark = tuple(int(v*0.45) for v in c)
        draw.rectangle([x, y, x+ICON, y+ICON], outline=dark, width=2)
        label = f"{i}"
        tx, ty = x+4, y+4
        try:
            l, t, rr, bb = draw.textbbox((tx, ty), label, font=font)
            draw.rectangle([l-2, t-2, rr+2, bb+2], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), label, fill=dark, font=font)

    vis_bgr = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
    ok, buf = cv2.imencode(".png", vis_bgr)
    with open(out, "wb") as f:
        f.write(buf.tobytes())
    print(f"\n-> {out}")

    # crop
    img = cv2.imread(out)
    crop = img[int(H*0.10):int(H*0.72), int(W*0.05):int(W*0.98)]
    cv2.imwrite(out.replace(".png", "_crop.png"), crop)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
