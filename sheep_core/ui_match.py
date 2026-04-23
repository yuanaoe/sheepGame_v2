"""UI 按钮模板匹配. 从 <game_templates>/ui/ 目录加载 btn_*.png, 全图 NCC 找最佳."""
from pathlib import Path

import cv2

from .image_utils import imread_u, alpha_to_white


def load_ui_templates(ui_dir):
    """加载 ui_dir 下 btn_*.png. 返回 dict[name] = RGB ndarray (原尺寸)."""
    out = {}
    for p in sorted(Path(ui_dir).glob("btn_*.png")):
        img = imread_u(p)
        if img is None:
            continue
        img = alpha_to_white(img)
        out[p.stem] = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    return out


def find_ui_button(img_rgb, ui_templates, score_thresh=0.75):
    """全图 matchTemplate 找所有按钮, 取分数最高且过阈值的.
    返回 {name, x, y, w, h, score} 或 None.
    """
    best = None
    for name, tpl in ui_templates.items():
        th, tw = tpl.shape[:2]
        if th > img_rgb.shape[0] or tw > img_rgb.shape[1]:
            continue
        res = cv2.matchTemplate(img_rgb, tpl, cv2.TM_CCOEFF_NORMED)
        _, score, _, loc = cv2.minMaxLoc(res)
        if score >= score_thresh and (best is None or score > best["score"]):
            best = {"name": name, "x": int(loc[0]), "y": int(loc[1]),
                    "w": int(tw), "h": int(th), "score": float(score)}
    return best
