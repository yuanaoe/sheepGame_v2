"""羊了个羊 瓦片: 模板库加载 / 白卡检测 / 分类 / 可视化.

templates/*.png → 16 类 icon 原图 (透明 PNG)
templates/ui/btn_*.png → UI 按钮 (不动画)

外部只需:
    from games.sheep.tiles import load_templates, find_tile_bboxes, classify_crop
"""
from pathlib import Path

import cv2
import numpy as np

from sheep_core.image_utils import imread_u, alpha_to_white, normalize_tile, get_font


# ── 游戏资源路径 ─────────────────────────────────────────────────────────────
# templates/ 在项目根目录, __file__ = games/sheep/tiles.py → 根需要 parents[2].
TEMPLATE_DIR = Path(__file__).resolve().parents[2] / "templates"
UI_TEMPLATE_DIR = TEMPLATE_DIR / "ui"
MATCH_SIZE = 96
DEFAULT_INSET = 0.08


# ── 模板加载 ─────────────────────────────────────────────────────────────────
def load_templates(template_dir=TEMPLATE_DIR, size=MATCH_SIZE):
    """返回 dict[label] = RGB ndarray (size, size, 3). 只扫顶层 *.png."""
    out = {}
    for p in sorted(Path(template_dir).glob("*.png")):
        img = imread_u(p)
        if img is None:
            continue
        img = alpha_to_white(img)
        rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        rgb = cv2.resize(rgb, (size, size), interpolation=cv2.INTER_AREA)
        out[p.stem] = rgb
    return out


# ── 白卡 icon 子框 ───────────────────────────────────────────────────────────
def extract_icon_bbox(card_rgb, pad=2):
    """白卡 crop 里找 icon 紧致框. 特征: 高 S 或 低 V, 过滤白边 + 顶部灰条.
    返回 (x, y, w, h) 或 None.
    """
    hsv = cv2.cvtColor(card_rgb, cv2.COLOR_RGB2HSV)
    S, V = hsv[:, :, 1], hsv[:, :, 2]
    mask = ((S > 45) | (V < 130)).astype(np.uint8) * 255
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    ys, xs = np.where(mask > 0)
    if len(xs) < 30:
        return None
    h, w = card_rgb.shape[:2]
    x0 = max(0, int(xs.min()) - pad)
    y0 = max(0, int(ys.min()) - pad)
    x1 = min(w, int(xs.max()) + 1 + pad)
    y1 = min(h, int(ys.max()) + 1 + pad)
    return x0, y0, x1 - x0, y1 - y0


# ── 分类 ─────────────────────────────────────────────────────────────────────
def classify_crop(crop_rgb, templates, normalize=True, use_icon_bbox=True):
    """返回 [(label, score), ...] 按 score 降序."""
    if use_icon_bbox:
        bb = extract_icon_bbox(crop_rgb)
        if bb is not None:
            x, y, w, h = bb
            crop_rgb = crop_rgb[y:y + h, x:x + w]
    q = normalize_tile(crop_rgb, MATCH_SIZE) if normalize else cv2.resize(
        crop_rgb, (MATCH_SIZE, MATCH_SIZE), interpolation=cv2.INTER_AREA
    )
    scores = []
    for label, tpl in templates.items():
        res = cv2.matchTemplate(q, tpl, cv2.TM_CCOEFF_NORMED)
        scores.append((label, float(res[0, 0])))
    scores.sort(key=lambda x: -x[1])
    return scores


# ── 白卡检测 ─────────────────────────────────────────────────────────────────
def find_tile_bboxes(img_rgb,
                     w_range=(55, 160),
                     h_range=(60, 180),
                     aspect_range=(0.55, 1.2),
                     board_top_frac=0.12,
                     board_bot_frac=0.95):
    """白卡片 (亮层, 顶层可点) 检测.
    HSV 低 S 高 V → 连通域 → 尺寸过滤.
    返回 [(x, y, w, h, 'bright'), ...] 按 y 再 x 排序.
    """
    h_img = img_rgb.shape[0]
    hsv = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2HSV)
    mask = cv2.inRange(hsv, (0, 0, 200), (180, 70, 255))
    y0 = int(h_img * board_top_frac)
    y1 = int(h_img * board_bot_frac)
    mask[:y0, :] = 0
    mask[y1:, :] = 0
    # 不做 CLOSE —— 瓦片间有深色边框, CLOSE 会把它们连起来
    num, _, stats, _ = cv2.connectedComponentsWithStats(mask, connectivity=8)
    boxes = []
    for i in range(1, num):
        x, y, w, h, _area = stats[i]
        if not (w_range[0] <= w <= w_range[1]):
            continue
        if not (h_range[0] <= h <= h_range[1]):
            continue
        ar = w / float(h)
        if not (aspect_range[0] <= ar <= aspect_range[1]):
            continue
        boxes.append((int(x), int(y), int(w), int(h), "bright"))
    boxes.sort(key=lambda b: (b[1] // 20, b[0]))
    return boxes


# ── 可视化 ───────────────────────────────────────────────────────────────────
def annotate(img_rgb, results):
    """results: list of (x, y, w, h, kind, label, conf). 返回 BGR 标注图."""
    from PIL import Image, ImageDraw
    pil = Image.fromarray(img_rgb).convert("RGB")
    draw = ImageDraw.Draw(pil)
    font = get_font(14)
    for x, y, w, h, kind, label, conf in results:
        if conf >= 0.6:
            color = (0, 200, 0)
        elif conf >= 0.4:
            color = (255, 140, 0)
        else:
            color = (220, 0, 0)
        thick = 2 if kind == "bright" else 1
        draw.rectangle([x, y, x + w, y + h], outline=color, width=thick)
        tag = "" if kind == "bright" else "~"
        text = f"{tag}{label} {conf:.2f}"
        tx, ty = x, max(0, y - 16)
        try:
            l, t, r, b = draw.textbbox((tx, ty), text, font=font)
            draw.rectangle([l - 1, t, r + 1, b], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), text, fill=color, font=font)
    return cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
