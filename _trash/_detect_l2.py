"""第二层检测 (step 2+3 of user 路线):
  1) 从第一层 bright bbox 向 8 邻域扩张 (±pitch, 0/±pitch)
  2) 每个候选 70x70 框, 取 4 条边带 (5 px 厚)
  3) 每条边带匹配:
       - 与 "遮挡后模板" 的 4 边带之一对应比 RGB L2 距离
       - 或与板面绿色比 (阵型外缘的边往外是绿色也合法)
       - 取更小那个作为 edge_score (越小越匹配)
  4) 中心区域亮度约束 (排除 "全板面绿色" 和 "第一层亮白")
  5) >= 3 条边 pass + 中心亮度合理 → 保留为 layer-2

用法: python _detect_l2.py raw/test_004/step_050.png [out.png]
"""
import os
import sys
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, _alpha_to_white, find_tile_bboxes, _get_font


ICON = 70
PITCH = 37
BAND = 5
BG_GREEN_RGB = np.array([195.0, 254.0, 139.0])

# 单边带距离阈值: p_mean 与 tpl_occ_edge 或 bg_green 的 L2 (RGB), <= 这个算 pass
EDGE_DIST_THRESH = 90
# 至少多少条边 pass
MIN_PASS_EDGES = 2
# 中心区域 (30x30 内圈) V 中位数必须在这个区间
# layer-2 理论档位 V ≈ 221*0.7 = 155; 留 ±20 容差
CENTER_V_RANGE = (135, 175)
# overlap 过滤: 超过 60% 重叠才剔除 (pitch=37/icon=70 正常重叠 47%, 别误杀)
OVERLAP_MAX_FRAC = 0.60
# 中心区域不能是板面绿色 (HSV hue 40-52 且 S > 80)
CENTER_MUST_NOT_BE_GREEN = True


def load_occluded_template(size=ICON, v_scale=0.7, s_scale=0.4):
    bg = _imread_u("templates/背景.png")
    bg_rgb = cv2.cvtColor(_alpha_to_white(bg), cv2.COLOR_BGR2RGB)
    tpl = cv2.resize(bg_rgb, (size, size), interpolation=cv2.INTER_AREA)
    hsv = cv2.cvtColor(tpl, cv2.COLOR_RGB2HSV).astype(np.float32)
    hsv[:, :, 1] *= s_scale
    hsv[:, :, 2] *= v_scale
    hsv = np.clip(hsv, 0, 255).astype(np.uint8)
    return cv2.cvtColor(hsv, cv2.COLOR_HSV2RGB)


def edge_band_means(img, band=BAND):
    return {
        "top":   img[0:band, :].reshape(-1, 3).mean(axis=0),
        "bot":   img[-band:, :].reshape(-1, 3).mean(axis=0),
        "left":  img[:, 0:band].reshape(-1, 3).mean(axis=0),
        "right": img[:, -band:].reshape(-1, 3).mean(axis=0),
    }


def overlap_with_bright(x, y, bright, frac_thresh=OVERLAP_MAX_FRAC):
    ax0, ay0, ax1, ay1 = x, y, x + ICON, y + ICON
    for (bx, by, bw, bh, _k) in bright:
        if bw > 85 or bh > 85:
            continue
        bx1, by1 = bx + bw, by + bh
        iw = max(0, min(ax1, bx1) - max(ax0, bx))
        ih = max(0, min(ay1, by1) - max(ay0, by))
        if iw * ih > ICON * ICON * frac_thresh:
            return True
    return False


def score_candidate(rgb, x, y, tpl_edges):
    patch = rgb[y:y+ICON, x:x+ICON]
    cand_edges = edge_band_means(patch)
    edge_scores = {}
    edge_match_kind = {}
    for name in ("top", "bot", "left", "right"):
        d_tpl = np.linalg.norm(cand_edges[name] - tpl_edges[name])
        d_bg  = np.linalg.norm(cand_edges[name] - BG_GREEN_RGB)
        if d_tpl <= d_bg:
            edge_scores[name] = d_tpl
            edge_match_kind[name] = "tpl"
        else:
            edge_scores[name] = d_bg
            edge_match_kind[name] = "bg"

    # 中心 30x30 内圈亮度 / 颜色判据
    cx = (ICON - 30) // 2
    center = patch[cx:cx+30, cx:cx+30]
    hsv = cv2.cvtColor(center, cv2.COLOR_RGB2HSV)
    v_med = float(np.median(hsv[:, :, 2]))
    h_med = float(np.median(hsv[:, :, 0]))
    s_med = float(np.median(hsv[:, :, 1]))
    center_is_green = (40 <= h_med <= 52 and s_med > 80 and v_med > 200)
    v_ok = CENTER_V_RANGE[0] <= v_med <= CENTER_V_RANGE[1]

    n_pass = sum(1 for d in edge_scores.values() if d <= EDGE_DIST_THRESH)
    keep = (n_pass >= MIN_PASS_EDGES) and v_ok and not center_is_green
    return {
        "edges": edge_scores,
        "kinds": edge_match_kind,
        "n_pass": n_pass,
        "v_med": v_med,
        "center_green": center_is_green,
        "keep": keep,
    }


def gen_l2_candidates(bright, W, H):
    """对每个 bright, 在 8 邻域生成 70x70 候选, 去重 (按左上角)."""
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
    out = out or "_l2_" + os.path.basename(src)
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    tpl_occ = load_occluded_template()
    tpl_edges = edge_band_means(tpl_occ)
    print(f"image {W}x{H}  bright {len(bright)}")
    print(f"遮挡模板 4 边 RGB mean:")
    for name, v in tpl_edges.items():
        print(f"  {name:5s} ({v[0]:5.1f},{v[1]:5.1f},{v[2]:5.1f})")

    cands = gen_l2_candidates(bright, W, H)
    print(f"\n生成候选 (8 邻域去重): {len(cands)}")
    cands = [(x, y) for (x, y) in cands if not overlap_with_bright(x, y, bright)]
    print(f"过滤掉与 bright 重叠 >25% 的: 剩 {len(cands)}")

    kept_raw = []
    rejected = []
    for (x, y) in cands:
        r = score_candidate(rgb, x, y, tpl_edges)
        if r["keep"]:
            kept_raw.append((x, y, r))
        else:
            rejected.append((x, y, r))

    # 去重: 两个保留候选中心距 <= PITCH/2 就合并, 留 edge dist 总和更小的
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
                dup = True
                break
        if not dup:
            kept.append((x, y, r))
    print(f"去重前: {len(kept_raw)}  去重后: {len(kept)}")

    print(f"\nlayer-2 保留: {len(kept)}    丢弃: {len(rejected)}")
    print("-- kept --")
    for (x, y, r) in kept[:20]:
        es = r["edges"]
        print(f"  ({x:3d},{y:4d})  v_med={r['v_med']:.0f}  "
              f"edges[T={es['top']:.0f} B={es['bot']:.0f} L={es['left']:.0f} R={es['right']:.0f}]  "
              f"pass={r['n_pass']}")

    # 第二层每张用不同颜色, 按阅读顺序 (y, x) 排序后循环一组高区分度色板
    kept.sort(key=lambda k: (k[1] // 20, k[0]))
    palette = [
        (230,  25,  75), (60, 180,  75), (255, 225,  25), (  0, 130, 200),
        (245, 130,  48), (145,  30, 180), ( 70, 240, 240), (240,  50, 230),
        (210, 245,  60), (250, 190, 190), (  0, 128, 128), (220, 190, 255),
        (170, 110,  40), (255, 250, 200), (128,   0,   0), (170, 255, 195),
        (128, 128,   0), (255, 215, 180), (  0,   0, 128),
    ]

    overlay = rgb.copy()
    for i, (x, y, r) in enumerate(kept):
        overlay[y:y+ICON, x:x+ICON] = np.array(palette[i % len(palette)],
                                               dtype=np.uint8)
    alpha = 0.55
    blended = cv2.addWeighted(overlay, alpha, rgb, 1 - alpha, 0)

    # 再画框线勾出边界
    pil = Image.fromarray(blended)
    draw = ImageDraw.Draw(pil)
    for i, (x, y, r) in enumerate(kept):
        c = palette[i % len(palette)]
        # 描边用同色系但更深一点
        dark = tuple(int(v * 0.55) for v in c)
        draw.rectangle([x, y, x+ICON, y+ICON], outline=dark, width=2)
    vis_bgr = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
    ok, buf = cv2.imencode(".png", vis_bgr)
    with open(out, "wb") as f:
        f.write(buf.tobytes())
    print(f"\n-> {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
