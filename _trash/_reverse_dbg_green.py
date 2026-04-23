"""反推 _dbg_green.png 的二值化算法.
思路: 对每个可能的阈值规则, 用 raw 图算一张二值, 跟 _dbg_green 像素对比,
取差异最小的那个规则.

测试几组:
  A. V < T                      (T ∈ 80,100,120,140,160,180,200)
  B. (~green) & (V < T)         (同 T)
  C. (~green) & (V < T) | (S > S_HI & V < V_HI)   预留
"""
import os
import numpy as np
import cv2

from match_tile import _imread_u


def load_raw_hsv(path="raw/test_004/step_050.png"):
    bgr = _imread_u(path)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    return rgb, hsv


def load_dbg(path="_dbg_green.png"):
    g = cv2.imread(path, cv2.IMREAD_GRAYSCALE)
    return (g < 128).astype(np.uint8)   # 1 = 黑


def iou_diff(pred_black, true_black):
    inter = int((pred_black & true_black).sum())
    union = int((pred_black | true_black).sum())
    xor = int((pred_black ^ true_black).sum())
    total = pred_black.size
    return {
        "xor": xor, "xor_pct": 100.0 * xor / total,
        "inter": inter, "union": union,
        "iou": inter / union if union else 0,
    }


def main():
    rgb, hsv = load_raw_hsv()
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    truth = load_dbg()
    H, W = truth.shape
    assert hsv.shape[:2] == truth.shape, "size mismatch"
    print(f"image {W}x{H}, truth black pixels = {truth.sum()} ({100*truth.mean():.2f}%)")

    green = (h >= 40) & (h <= 52) & (s > 80) & (v > 200)
    print(f"green mask pixels = {int(green.sum())} ({100*green.mean():.2f}%)")

    print("\n=== A: black = V < T ===")
    for T in (60, 80, 100, 120, 140, 160, 180, 200):
        pred = (v < T).astype(np.uint8)
        d = iou_diff(pred, truth)
        print(f"  T={T:3d}  pred_black={100*pred.mean():.2f}%  "
              f"xor={d['xor_pct']:.2f}%  iou={d['iou']:.3f}")

    print("\n=== B: black = (~green) & (V < T) ===")
    for T in (60, 80, 100, 120, 140, 160, 180, 200):
        pred = ((~green) & (v < T)).astype(np.uint8)
        d = iou_diff(pred, truth)
        print(f"  T={T:3d}  pred_black={100*pred.mean():.2f}%  "
              f"xor={d['xor_pct']:.2f}%  iou={d['iou']:.3f}")

    # 查看 truth=黑 但 pred=白 和 truth=白 但 pred=黑 的分布
    # 用 T=best 中的那个跑一下详情
    print("\n=== 像素类型分析 (best B 的 T) ===")
    best_T = None; best_iou = -1
    for T in range(40, 220, 5):
        pred = ((~green) & (v < T)).astype(np.uint8)
        d = iou_diff(pred, truth)
        if d["iou"] > best_iou:
            best_iou = d["iou"]; best_T = T
    print(f"best B: T={best_T}  iou={best_iou:.3f}")

    pred = ((~green) & (v < best_T)).astype(np.uint8)
    fp = (pred == 1) & (truth == 0)          # pred 黑 但真相白 -> 多黑了
    fn = (pred == 0) & (truth == 1)          # pred 白 但真相黑 -> 少黑了

    def sample_stats(name, mask):
        if mask.sum() == 0:
            print(f"  {name}: 0 像素")
            return
        vs = v[mask]; ss = s[mask]; hs = h[mask]
        print(f"  {name}: {int(mask.sum())} 像素 ({100*mask.mean():.2f}%)")
        print(f"    V: min={vs.min()} max={vs.max()} mean={vs.mean():.1f}")
        print(f"    S: min={ss.min()} max={ss.max()} mean={ss.mean():.1f}")
        print(f"    H: min={hs.min()} max={hs.max()} mean={hs.mean():.1f}")

    sample_stats("FP (pred黑 真白, '多黑了')", fp)
    sample_stats("FN (pred白 真黑, '少黑了')", fn)

    # 输出 best 预测图
    out = np.where(pred, 0, 255).astype(np.uint8)
    cv2.imwrite(f"_best_B_T{best_T}.png", out)
    print(f"\n写出: _best_B_T{best_T}.png")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
