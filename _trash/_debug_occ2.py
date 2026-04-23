"""遮挡瓦片识别 v2 —— 带可见性掩码的滑窗 matchTemplate。

思路:
  - 用 find_tile_bboxes 拿到亮层
  - 在亮层之下 (物理上是更深层) 做滑窗搜索，每个候选位置构造一张
    visibility mask: 被亮卡覆盖的像素 = 不可见
  - 对 16 模板做 cv2.matchTemplate(TM_CCORR_NORMED, mask=mask_tpl),
    但因 mask 要求每个模板位置都相同，这里改为手写向量化 NCC
  - 逐候选 × 逐模板取 argmax, 分数 >= THRESH 且与亮层 IOU 小则保留

用法:
  python _debug_occ2.py raw/test_004/step_050.png [out.png]
"""
import os
import sys
import numpy as np
import cv2

from match_tile import (_imread_u, load_templates, find_tile_bboxes,
                        _alpha_to_white, annotate)


ICON = 60                      # 滑窗尺寸（icon 在游戏里的像素大小）
STRIDE = 4
SCORE_THRESH = 0.45
NMS_IOU = 0.35
MIN_VISIBLE_FRAC = 0.25        # 可见像素 >=25% 才打分


def prepare_templates(tpls, size=ICON):
    """把 templates 重采样到 icon 尺寸, 返回 (name, tpl_gray) list."""
    out = []
    for name, rgb in tpls.items():
        g = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY)
        g = cv2.resize(g, (size, size), interpolation=cv2.INTER_AREA)
        out.append((name, g.astype(np.float32)))
    return out


def build_cover_mask(shape_hw, bright_boxes):
    """返回 uint8 mask, 亮卡覆盖像素=1, 其余=0。"""
    m = np.zeros(shape_hw, np.uint8)
    for (x, y, w, h, _k) in bright_boxes:
        m[y:y+h, x:x+w] = 1
    return m


def masked_ncc(patch, tpl, vis):
    """可见像素上做 NCC. patch/tpl: (H,W) float32, vis: (H,W) bool."""
    n = int(vis.sum())
    if n < int(ICON * ICON * MIN_VISIBLE_FRAC):
        return -1.0
    pv = patch[vis]; tv = tpl[vis]
    pc = pv - pv.mean(); tc = tv - tv.mean()
    num = float((pc * tc).sum())
    den = float(np.sqrt((pc * pc).sum() * (tc * tc).sum()))
    return num / den if den > 1e-6 else 0.0


def nms(dets, iou_t=NMS_IOU):
    """dets: list of (score, x, y, w, h, label). 贪心 NMS."""
    out = []
    for d in sorted(dets, key=lambda d: -d[0]):
        keep = True
        for o in out:
            ax0, ay0 = d[1], d[2]; ax1, ay1 = ax0+d[3], ay0+d[4]
            bx0, by0 = o[1], o[2]; bx1, by1 = bx0+o[3], by0+o[4]
            ix0, iy0 = max(ax0, bx0), max(ay0, by0)
            ix1, iy1 = min(ax1, bx1), min(ay1, by1)
            iw, ih = max(0, ix1-ix0), max(0, iy1-iy0)
            inter = iw * ih
            u = d[3]*d[4] + o[3]*o[4] - inter
            if u and inter / u > iou_t:
                keep = False; break
        if keep:
            out.append(d)
    return out


def main(src, out=None):
    out = out or "_occ2_" + os.path.basename(src)
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    gray = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY).astype(np.float32)
    H, W = gray.shape

    bright = find_tile_bboxes(rgb)
    cover = build_cover_mask(gray.shape, bright)
    tpls = prepare_templates(load_templates())

    # 搜索区域: 板面带
    y0 = int(H * 0.12); y1 = int(H * 0.80)
    x0 = int(W * 0.10); x1 = int(W * 0.90)

    dets = []
    for y in range(y0, y1 - ICON, STRIDE):
        for x in range(x0, x1 - ICON, STRIDE):
            vis = cover[y:y+ICON, x:x+ICON] == 0
            # 纯被覆盖的跳掉
            if vis.sum() < ICON * ICON * MIN_VISIBLE_FRAC:
                continue
            # 纯可见的 (完全没被任何亮卡压) 交给亮层自己处理, 不重复识别
            if vis.sum() > ICON * ICON * 0.92:
                continue
            patch = gray[y:y+ICON, x:x+ICON]
            best_score, best_label = -1.0, None
            for name, tpl in tpls:
                s = masked_ncc(patch, tpl, vis)
                if s > best_score:
                    best_score, best_label = s, name
            if best_score >= SCORE_THRESH:
                dets.append((best_score, x, y, ICON, ICON, best_label))

    dets = nms(dets)
    print(f"候选 {len(dets)} 个 (thresh={SCORE_THRESH}, stride={STRIDE})")
    for (s, x, y, w, h, lb) in sorted(dets, key=lambda d: (d[2], d[1])):
        print(f"  ({x:3d},{y:4d}) {w}x{h}  {lb:<8s} {s:.2f}")

    # 可视化: 亮层绿框, dim 橙红
    results = []
    for (x, y, w, h, _k) in bright:
        results.append((x, y, w, h, "bright", "", 0.99))
    for (s, x, y, w, h, lb) in dets:
        results.append((x, y, w, h, "dim", lb, s))
    vis = annotate(rgb, results)
    ok, buf = cv2.imencode(".png", vis)
    with open(out, "wb") as f:
        f.write(buf.tobytes())
    print(f"-> {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
