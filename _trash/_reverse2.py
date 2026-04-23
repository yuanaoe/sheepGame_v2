"""新假设: white = green_board | cream_tile_face
  green_board: H∈[40,52] & S>80 & V>200
  cream_tile:  S < s_th & V > v_th
其它 = black.
扫 (s_th, v_th) 找最贴近 _dbg_green.png 的组合.
"""
import os
import numpy as np
import cv2

from match_tile import _imread_u


def main():
    bgr = _imread_u("raw/test_004/step_050.png")
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    H, W = v.shape

    truth = (cv2.imread("_dbg_green.png", cv2.IMREAD_GRAYSCALE) < 128).astype(np.uint8)
    print(f"truth black = {100*truth.mean():.2f}%")

    green = (h >= 40) & (h <= 52) & (s > 80) & (v > 200)

    best = None
    for s_th in (30, 40, 50, 60, 80, 100):
        for v_th in (140, 160, 180, 200, 220):
            cream = (s < s_th) & (v > v_th)
            white = green | cream
            pred_black = (~white).astype(np.uint8)
            inter = int((pred_black & truth).sum())
            union = int((pred_black | truth).sum())
            xor = int((pred_black ^ truth).sum())
            iou = inter / union if union else 0
            if (best is None) or iou > best["iou"]:
                best = {"s_th": s_th, "v_th": v_th, "iou": iou,
                        "xor_pct": 100*xor/pred_black.size,
                        "pred_pct": 100*pred_black.mean()}
            print(f"  s<{s_th:3d} & v>{v_th:3d}  "
                  f"pred_black={100*pred_black.mean():.2f}%  "
                  f"xor={100*xor/pred_black.size:.2f}%  iou={iou:.3f}")
    print(f"\nBEST: s_th={best['s_th']} v_th={best['v_th']} "
          f"iou={best['iou']:.3f} xor={best['xor_pct']:.2f}%")

    # 写出
    cream = (s < best['s_th']) & (v > best['v_th'])
    white = green | cream
    out = np.where(white, 255, 0).astype(np.uint8)
    name = f"_rev2_s{best['s_th']}_v{best['v_th']}.png"
    cv2.imwrite(name, out)
    print(f"写出: {name}")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
