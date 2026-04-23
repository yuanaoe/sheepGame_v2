"""分析遮挡效果: 对比第一层 vs 第二层 vs 绿色板面的像素统计。

做法:
  A) 从 find_tile_bboxes 找到第一层 (30 张 bright)
  B) 采样 "第一层卡面中心" (卡框内 40% 内圈, 避开描边) 的像素统计
  C) 采样板面绿色 (四角) 的统计
  D) 在 "bright 之间的空位" (x±pitch, y±pitch 偏移) 采样, 排除落在 bright 里
     的位置, 剩下的就是"第二层或更深层"的候选
  E) 比较三类的 HSV / RGB 分布, 找遮挡差异

同时也加载 背景.png 作为 "未遮挡空白瓦片" 的理论参考。

用法: python _analyze_occ.py raw/test_004/step_050.png
"""
import sys
import numpy as np
import cv2
from pathlib import Path

from match_tile import _imread_u, find_tile_bboxes


PITCH = 37
ICON = 70
INNER_FRAC = 0.4   # 采样中心 40% 内圈


def stats(patch_rgb, label):
    h, w = patch_rgb.shape[:2]
    hsv = cv2.cvtColor(patch_rgb, cv2.COLOR_RGB2HSV)
    rgb_mean = patch_rgb.reshape(-1, 3).mean(axis=0)
    rgb_med  = np.median(patch_rgb.reshape(-1, 3), axis=0)
    hsv_mean = hsv.reshape(-1, 3).mean(axis=0)
    hsv_med  = np.median(hsv.reshape(-1, 3), axis=0)
    V = hsv[:,:,2].flatten()
    S = hsv[:,:,1].flatten()
    print(f"  [{label}] n={h*w:5d}  "
          f"RGB mean=({rgb_mean[0]:5.1f},{rgb_mean[1]:5.1f},{rgb_mean[2]:5.1f}) "
          f"med=({rgb_med[0]:5.1f},{rgb_med[1]:5.1f},{rgb_med[2]:5.1f})")
    print(f"           "
          f"HSV mean=({hsv_mean[0]:5.1f},{hsv_mean[1]:5.1f},{hsv_mean[2]:5.1f}) "
          f"med=({hsv_med[0]:5.1f},{hsv_med[1]:5.1f},{hsv_med[2]:5.1f})")
    print(f"           V: p10={np.percentile(V,10):.0f} p50={np.percentile(V,50):.0f} p90={np.percentile(V,90):.0f}   "
          f"S: p10={np.percentile(S,10):.0f} p50={np.percentile(S,50):.0f} p90={np.percentile(S,90):.0f}")


def inner_patch(rgb, x, y, w, h, frac=INNER_FRAC):
    """取 bbox 内 frac 比例的中心子框。"""
    iw, ih = int(w * frac), int(h * frac)
    x0 = x + (w - iw) // 2
    y0 = y + (h - ih) // 2
    return rgb[y0:y0+ih, x0:x0+iw]


def covered_by_bright(x, y, bright, size=ICON):
    """框 (x,y,size,size) 是否与任意 bright 相交重叠 > 50%。"""
    ax0, ay0, ax1, ay1 = x, y, x+size, y+size
    for (bx, by, bw, bh, _k) in bright:
        bx1, by1 = bx+bw, by+bh
        iw = max(0, min(ax1, bx1) - max(ax0, bx))
        ih = max(0, min(ay1, by1) - max(ay0, by))
        if iw * ih > size * size * 0.3:
            return True
    return False


def main(src):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]
    bright = find_tile_bboxes(rgb)
    print(f"image {W}x{H}  bright {len(bright)}")

    # ── A. 第一层卡面中心像素 (全部 bright 的内圈拼起来)
    a_pixels = []
    for (x, y, w, h, _k) in bright:
        if w > 85 or h > 85:  # 跳过粘连/UI 误报
            continue
        a_pixels.append(inner_patch(rgb, x, y, w, h).reshape(-1, 3))
    a_patch = np.concatenate(a_pixels, axis=0).reshape(-1, 1, 3)
    print("\n-- A: 第一层卡面中心 (bright 内 40% 内圈) --")
    stats(a_patch, "bright_center")

    # ── B. 板面绿色 (四角 + 底部)
    samples = []
    for (fy, fx) in [(0.12, 0.02), (0.30, 0.02), (0.50, 0.02),
                     (0.30, 0.98), (0.55, 0.50)]:
        y, x = int(H*fy), int(W*fx)
        samples.append(rgb[y-10:y+10, x-5:x+15] if x+15 < W else rgb[y-10:y+10, x-20:x])
    b_patch = np.concatenate([s.reshape(-1, 3) for s in samples]).reshape(-1, 1, 3)
    print("\n-- B: 板面绿色背景 --")
    stats(b_patch, "board_green")

    # ── C. 第二层候选: bright 偏移 pitch 的位置, 排除被 bright 主导的
    # 每个 bright 向 4 个对角方向偏移 pitch 各采一块
    c_pixels = []
    c_coords = []
    for (x, y, w, h, _k) in bright:
        if w > 85 or h > 85:
            continue
        cx, cy = x + w//2, y + h//2
        for (dx, dy) in [(PITCH, 0), (-PITCH, 0), (0, PITCH), (0, -PITCH),
                         (PITCH, PITCH), (PITCH, -PITCH),
                         (-PITCH, PITCH), (-PITCH, -PITCH)]:
            nx, ny = cx + dx - ICON//2, cy + dy - ICON//2
            if nx < 0 or ny < 0 or nx+ICON >= W or ny+ICON >= H:
                continue
            # 必须不重叠 bright 太多
            if covered_by_bright(nx, ny, bright):
                continue
            patch = inner_patch(rgb, nx, ny, ICON, ICON)
            # 必须不是绿色板面 (中心像素 HSV 判定)
            cp = cv2.cvtColor(patch, cv2.COLOR_RGB2HSV)
            center_hsv = cp[cp.shape[0]//2, cp.shape[1]//2]
            if 40 <= center_hsv[0] <= 52 and center_hsv[1] >= 80:
                continue
            c_pixels.append(patch.reshape(-1, 3))
            c_coords.append((nx, ny))
    if c_pixels:
        c_patch = np.concatenate(c_pixels, axis=0).reshape(-1, 1, 3)
        print(f"\n-- C: 第二层候选中心 (bright 外扩 pitch 取样, n_patches={len(c_pixels)}) --")
        stats(c_patch, "layer2_candidates")
    else:
        print("\n-- C: 没采到第二层候选 --")

    # ── 对比 背景.png (未遮挡 blank tile 参考)
    bg = _imread_u("templates/背景.png")
    if bg.ndim == 3 and bg.shape[2] == 4:
        alpha = bg[:,:,3] > 128
        bg_rgb = cv2.cvtColor(bg[:,:,:3], cv2.COLOR_BGR2RGB)
        # 只在 alpha 内采 (排除透明圆角)
        bg_face = bg_rgb[alpha].reshape(-1, 1, 3)
        print("\n-- 参考: 背景.png 非透明区 --")
        stats(bg_face, "blank_tile_bg")


if __name__ == "__main__":
    main(sys.argv[1])
