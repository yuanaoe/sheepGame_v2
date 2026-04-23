"""遮挡瓦片识别 v3 —— 网格锚点 + 彩色 masked NCC。

关键观察:
  - 相邻瓦片中心距 pitch ~= 37-38 px (含层间半格错位)
  - 所以所有瓦片 (不论哪层) 的 (x, y) 都落在 pitch 网格上
  - 从亮层推出网格原点, 枚举全部网格点, 只测"被亮卡部分覆盖"的候选
  - 对每个候选, 在可见像素上做 3 通道 NCC

用法: python _debug_occ3.py raw/test_004/step_050.png [out.png]
"""
import os
import sys
import numpy as np
import cv2

from match_tile import _imread_u, load_templates, find_tile_bboxes, annotate


ICON = 64                      # 瓦片尺寸 (用 64 比 70 稍小, 避开白边干扰)
PITCH = 37                     # 网格间距 (含层间错位)
SCORE_THRESH = 0.50
VIS_FRAC_MIN = 0.20            # 可见率 >=20% 才打分
VIS_FRAC_MAX = 0.75            # 可见率 >75% 跳过 (那是亮层自己)
NMS_IOU = 0.30


def infer_grid(bright_boxes):
    """从亮层 bbox 推 (x0, y0) 锚点 + 用统一 pitch。"""
    if not bright_boxes:
        return None, None, PITCH
    xs = [b[0] for b in bright_boxes]
    ys = [b[1] for b in bright_boxes]
    # 取 x,y 众数 mod pitch
    x_offs = [x % PITCH for x in xs]
    y_offs = [y % PITCH for y in ys]
    x0 = int(np.bincount(x_offs).argmax())
    y0 = int(np.bincount(y_offs).argmax())
    return x0, y0, PITCH


def build_cover_mask(shape_hw, bright):
    m = np.zeros(shape_hw, np.uint8)
    for (x, y, w, h, _k) in bright:
        m[y:y+h, x:x+w] = 1
    return m


def prepare_templates(tpls, size=ICON):
    out = []
    for name, rgb in tpls.items():
        r = cv2.resize(rgb, (size, size), interpolation=cv2.INTER_AREA)
        out.append((name, r.astype(np.float32)))
    return out


def masked_ncc_rgb(patch, tpl, vis):
    """3 通道合起来算 NCC; vis: (H,W) bool"""
    n = int(vis.sum())
    if n < ICON * ICON * VIS_FRAC_MIN:
        return -1.0
    pv = patch[vis].reshape(-1)   # (N*3,)
    tv = tpl[vis].reshape(-1)
    pc = pv - pv.mean(); tc = tv - tv.mean()
    den = np.sqrt((pc*pc).sum() * (tc*tc).sum())
    return float((pc*tc).sum() / den) if den > 1e-6 else 0.0


def nms(dets, iou_t=NMS_IOU):
    out = []
    for d in sorted(dets, key=lambda d: -d[0]):
        keep = True
        for o in out:
            ax0, ay0, ax1, ay1 = d[1], d[2], d[1]+d[3], d[2]+d[4]
            bx0, by0, bx1, by1 = o[1], o[2], o[1]+o[3], o[2]+o[4]
            iw = max(0, min(ax1, bx1) - max(ax0, bx0))
            ih = max(0, min(ay1, by1) - max(ay0, by0))
            inter = iw * ih
            u = d[3]*d[4] + o[3]*o[4] - inter
            if u and inter/u > iou_t:
                keep = False; break
        if keep:
            out.append(d)
    return out


def main(src, out=None):
    out = out or "_occ3_" + os.path.basename(src)
    bgr = _imread_u(src)
    rgb_u8 = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    rgb = rgb_u8.astype(np.float32)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb_u8)
    x0, y0, pitch = infer_grid(bright)
    if x0 is None:
        print("没亮层, 放弃"); return
    cover = build_cover_mask((H, W), bright)
    tpls = prepare_templates(load_templates())

    # 板面带
    py0 = int(H * 0.12); py1 = int(H * 0.82)
    px0 = int(W * 0.10); px1 = int(W * 0.95)

    cand = []
    y = y0
    while y < py1 - ICON:
        if y >= py0:
            x = x0
            while x < px1 - ICON:
                if x >= px0:
                    cand.append((x, y))
                x += pitch
        y += pitch

    print(f"亮层 {len(bright)} 张, 网格候选 {len(cand)} 个 (x0={x0}, y0={y0}, pitch={pitch})")

    dets = []
    for (x, y) in cand:
        vis = cover[y:y+ICON, x:x+ICON] == 0
        vf = vis.sum() / (ICON * ICON)
        if not (VIS_FRAC_MIN <= vf <= VIS_FRAC_MAX):
            continue
        patch = rgb[y:y+ICON, x:x+ICON]
        best_s, best_lb = -1.0, None
        for name, tpl in tpls:
            s = masked_ncc_rgb(patch, tpl, vis)
            if s > best_s:
                best_s, best_lb = s, name
        if best_s >= SCORE_THRESH:
            dets.append((best_s, x, y, ICON, ICON, best_lb, vf))

    dets_nms = nms([d[:6] for d in dets])
    vf_by_key = {(d[1], d[2]): d[6] for d in dets}
    print(f"dim 候选 (NCC>={SCORE_THRESH}, NMS 后) {len(dets_nms)}:")
    for (s, x, y, w, h, lb) in sorted(dets_nms, key=lambda d: (d[2], d[1])):
        print(f"  ({x:3d},{y:4d}) vis={vf_by_key[(x,y)]*100:.0f}%  "
              f"{lb:<8s} {s:.2f}")

    results = []
    for (x, y, w, h, _k) in bright:
        results.append((x, y, w, h, "bright", "", 0.99))
    for (s, x, y, w, h, lb) in dets_nms:
        results.append((x, y, w, h, "dim", lb, s))
    vis_img = annotate(rgb_u8, results)
    ok, buf = cv2.imencode(".png", vis_img)
    with open(out, "wb") as f:
        f.write(buf.tobytes())
    print(f"-> {out}")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
