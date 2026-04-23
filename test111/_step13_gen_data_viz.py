"""gen_data.py 合成规则示意图.

3 栏:
  左: 单张完整 L1 卡 (卡底 + 物品)
  中: 两张错位堆叠, 后放的盖住前放的
  右: 下层"可见前景"的 bbox + 可见比
"""
import os, sys
from pathlib import Path

import cv2
import numpy as np

_PR = Path(__file__).resolve().parents[1]
os.chdir(_PR); sys.path.insert(0, str(_PR))

from sheep_core.image_utils import imread_u  # noqa: E402

CARD = imread_u("templates/背景.png")            # RGBA 卡底
ITEM_A = imread_u("templates/胡萝卜.png")         # 会被压的
ITEM_B = imread_u("templates/玉米.png")           # 压上去的


def alpha_paste(bg, fg, x, y):
    """把 fg (RGBA) 贴到 bg (RGB) 的 (x,y), 返回新 bg + fg alpha mask 在 bg 上的位置."""
    H, W = bg.shape[:2]
    fh, fw = fg.shape[:2]
    x1, y1 = min(W, x + fw), min(H, y + fh)
    x0, y0 = max(0, x), max(0, y)
    if x1 <= x0 or y1 <= y0:
        return bg.copy(), np.zeros((H, W), np.uint8)
    crop_x0, crop_y0 = x0 - x, y0 - y
    crop_x1, crop_y1 = crop_x0 + (x1 - x0), crop_y0 + (y1 - y0)
    patch = fg[crop_y0:crop_y1, crop_x0:crop_x1]
    alpha = patch[:, :, 3].astype(np.float32) / 255
    rgb = patch[:, :, :3]
    out = bg.copy()
    roi = out[y0:y1, x0:x1].astype(np.float32)
    roi = rgb * alpha[:, :, None] + roi * (1 - alpha[:, :, None])
    out[y0:y1, x0:x1] = roi.astype(np.uint8)
    mask = np.zeros((H, W), np.uint8)
    mask[y0:y1, x0:x1] = (patch[:, :, 3] > 32).astype(np.uint8) * 255
    return out, mask


def make_card(item_rgba):
    """把 item 居中贴到卡底, 返回 RGBA 卡."""
    card = CARD.copy()
    ch, cw = card.shape[:2]
    ih, iw = item_rgba.shape[:2]
    x, y = (cw - iw) // 2, (ch - ih) // 2
    # card 是 RGBA, 先转 RGB 贴再把 alpha 保留
    card_rgb = card[:, :, :3].copy()
    card_rgb, _ = alpha_paste(card_rgb, item_rgba, x, y)
    out = np.dstack([card_rgb, card[:, :, 3]])
    return out


def panel(W, H, label, bg_col=(60, 140, 80)):
    p = np.full((H, W, 3), bg_col, dtype=np.uint8)
    cv2.rectangle(p, (0, 0), (W, 28), (0, 0, 0), -1)
    cv2.putText(p, label, (8, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.55,
                (0, 255, 255), 1, cv2.LINE_AA)
    return p


def main():
    PW, PH = 280, 320
    cards = [make_card(ITEM_A), make_card(ITEM_B)]

    # ── 栏 1: 完整 L1 ─────────────────────────
    p1 = panel(PW, PH, "1. 完整 L1 (单张)")
    ch, cw = cards[0].shape[:2]
    scale = min((PW - 40) / cw, (PH - 80) / ch)
    cw2, ch2 = int(cw * scale), int(ch * scale)
    card_rgb = cv2.cvtColor(cards[0], cv2.COLOR_BGRA2BGR)
    card_small = cv2.resize(card_rgb, (cw2, ch2))
    x = (PW - cw2) // 2
    y = 50
    p1[y:y + ch2, x:x + cw2] = card_small
    cv2.putText(p1, "胡萝卜 (L1)", (x, y + ch2 + 20),
                cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255),
                1, cv2.LINE_AA)

    # ── 栏 2: 错位堆叠 ────────────────────────
    p2 = panel(PW, PH, "2. 错位堆叠 (后放盖前放)")
    card_a_small = cv2.resize(cards[0], (cw2, ch2))   # RGBA
    card_b_small = cv2.resize(cards[1], (cw2, ch2))   # RGBA
    x_a, y_a = (PW - cw2) // 2 - 25, 40
    x_b = x_a + int(cw2 * 0.55)        # 向右下错位 ~55%
    y_b = y_a + int(ch2 * 0.45)
    # 先贴 A (下层), 再贴 B (上层, 盖住 A 的右下)
    stacked = cv2.cvtColor(cards[0].copy(), cv2.COLOR_BGRA2BGR)  # dummy
    stacked = np.full((PH, PW, 3), (60, 140, 80), dtype=np.uint8)
    stacked[:28] = (0, 0, 0)
    cv2.putText(stacked, "2. 错位堆叠 (后放盖前放)", (8, 20),
                cv2.FONT_HERSHEY_SIMPLEX, 0.55, (0, 255, 255), 1, cv2.LINE_AA)
    stacked, mask_a = alpha_paste(stacked, card_a_small, x_a, y_a)
    stacked, mask_b = alpha_paste(stacked, card_b_small, x_b, y_b)
    # 标注
    cv2.putText(stacked, "A (胡萝卜 下层)", (x_a, y_a - 3),
                cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 200, 0),
                1, cv2.LINE_AA)
    cv2.putText(stacked, "B (玉米 上层)", (x_b, y_b + ch2 + 14),
                cv2.FONT_HERSHEY_SIMPLEX, 0.4, (0, 255, 255),
                1, cv2.LINE_AA)
    p2 = stacked

    # ── 栏 3: 下层可见 bbox + 可见比 ───────────
    p3 = np.full((PH, PW, 3), (60, 140, 80), dtype=np.uint8)
    p3[:28] = (0, 0, 0)
    cv2.putText(p3, "3. A 的可见前景 bbox", (8, 20),
                cv2.FONT_HERSHEY_SIMPLEX, 0.55, (0, 255, 255), 1, cv2.LINE_AA)
    # 在栏 3 里重走一遍: 先贴 A, 再"扣掉"B 遮挡
    stage = np.full((PH, PW, 3), (60, 140, 80), dtype=np.uint8)
    stage[:28] = (0, 0, 0)
    stage, mask_a3 = alpha_paste(stage, card_a_small, x_a, y_a)
    # 计算 B 要覆盖 A 的 mask
    _, mask_b3 = alpha_paste(stage.copy(), card_b_small, x_b, y_b)
    # A 被 B 遮挡: mask_a 且 mask_b 同时为 1 的位置
    occluded = (mask_a3 > 0) & (mask_b3 > 0)
    # 画出: 被遮挡部分涂灰+横纹, 可见部分原样
    overlay = stage.copy()
    overlay[occluded] = (50, 50, 50)
    stage = cv2.addWeighted(overlay, 0.65, stage, 0.35, 0)
    # 可见区 = mask_a3 且非 occluded
    visible = (mask_a3 > 0) & ~occluded
    orig_area = int((mask_a3 > 0).sum())
    vis_area = int(visible.sum())
    vis_ratio = vis_area / max(1, orig_area)
    # 可见 bbox
    ys, xs = np.where(visible)
    if len(xs) > 0:
        bx0, by0 = xs.min(), ys.min()
        bx1, by1 = xs.max(), ys.max()
        cv2.rectangle(stage, (bx0, by0), (bx1, by1),
                      (0, 220, 0), 2)
        cv2.putText(stage, f"可见比 {vis_ratio:.2f}",
                    (bx0, by0 - 4),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.42, (0, 220, 0),
                    1, cv2.LINE_AA)
    cv2.putText(stage, f"规则: 可见比 >= 0.25 则保留",
                (8, PH - 10),
                cv2.FONT_HERSHEY_SIMPLEX, 0.4, (255, 255, 255),
                1, cv2.LINE_AA)
    p3 = stage

    grid = np.hstack([p1, p2, p3])
    cv2.line(grid, (PW, 0), (PW, PH), (255, 255, 0), 1)
    cv2.line(grid, (PW * 2, 0), (PW * 2, PH), (255, 255, 0), 1)

    out = Path("raw/test_000") / "_gen_data_rule_demo.png"
    out.parent.mkdir(parents=True, exist_ok=True)
    cv2.imwrite(str(out), grid)
    print(f"saved -> {out}")


if __name__ == "__main__":
    main()
