"""
模板匹配替代 YOLO-cls。

核心假设：游戏内所有瓦片都是 templates/ 里 16 张原图叠遮挡/暗化效果渲染的。
所以分类 = 对 crop 做亮度/饱和度归一 → 与 16 模板做 NCC → 取最大。

用法:
    from match_tile import load_templates, find_tile_bboxes, classify_crop
    tpls = load_templates()
    boxes = find_tile_bboxes(img_rgb)
    for (x, y, w, h) in boxes:
        crop = img_rgb[y:y+h, x:x+w]
        label, conf = classify_crop(crop, tpls)[0]
"""
from pathlib import Path
import cv2
import numpy as np


TEMPLATE_DIR = Path(__file__).parent / "templates"
UI_TEMPLATE_DIR = TEMPLATE_DIR / "ui"
MATCH_SIZE = 96            # 归一化比较尺寸
DEFAULT_INSET = 0.08       # crop 裁边比例（去卡片白边）


# ── 模板加载 ───────────────────────────────────────────────────────────────
def _imread_u(path):
    """中文路径 cv2.imread 有坑，用 imdecode 绕开。返回 BGR(A)。"""
    arr = np.fromfile(str(path), dtype=np.uint8)
    return cv2.imdecode(arr, cv2.IMREAD_UNCHANGED)


def _alpha_to_white(img):
    """RGBA → RGB（白底合成）。原图是透明 PNG。"""
    if img.ndim == 3 and img.shape[2] == 4:
        alpha = img[:, :, 3:4].astype(np.float32) / 255.0
        bgr = img[:, :, :3].astype(np.float32)
        white = np.ones_like(bgr) * 255.0
        out = alpha * bgr + (1 - alpha) * white
        return out.astype(np.uint8)
    return img[:, :, :3]


def load_templates(template_dir=TEMPLATE_DIR, size=MATCH_SIZE):
    """返回 dict[label] = RGB ndarray (size, size, 3)。
    只扫顶层 *.png —— templates/ui/ 里的按钮模板不进来。
    """
    out = {}
    for p in sorted(Path(template_dir).glob("*.png")):
        img = _imread_u(p)
        if img is None:
            continue
        img = _alpha_to_white(img)                 # BGR
        rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
        rgb = cv2.resize(rgb, (size, size), interpolation=cv2.INTER_AREA)
        out[p.stem] = rgb
    return out


def load_ui_templates(ui_dir=UI_TEMPLATE_DIR):
    """返回 dict[btn_name] = RGB ndarray 原尺寸。"""
    out = {}
    for p in sorted(Path(ui_dir).glob("btn_*.png")):
        img = _imread_u(p)
        if img is None:
            continue
        img = _alpha_to_white(img)                 # BGR
        out[p.stem] = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    return out


def find_ui_button(img_rgb, ui_templates, score_thresh=0.75):
    """全图 matchTemplate 找所有按钮，取分数最高一个 >= 阈值的。
    返回 {name, x, y, w, h, score} 或 None。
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


# ── 归一化 ─────────────────────────────────────────────────────────────────
def normalize_tile(crop_rgb, size=MATCH_SIZE):
    """消除暗化/饱和度降低：V 和 S 做 min-max 拉伸。"""
    img = cv2.resize(crop_rgb, (size, size), interpolation=cv2.INTER_AREA)
    hsv = cv2.cvtColor(img, cv2.COLOR_RGB2HSV).astype(np.float32)
    for c in (1, 2):  # S, V
        ch = hsv[:, :, c]
        lo, hi = float(ch.min()), float(ch.max())
        if hi - lo > 5:
            hsv[:, :, c] = (ch - lo) * 255.0 / (hi - lo)
    hsv = np.clip(hsv, 0, 255).astype(np.uint8)
    return cv2.cvtColor(hsv, cv2.COLOR_HSV2RGB)


# ── 从白卡里切 icon 框（去除白边 + 顶部灰条）────────────────────────────────
def extract_icon_bbox(card_rgb, pad=2):
    """在白卡 crop 里找 icon 的紧致框。
    icon 像素特征: 高饱和（彩色）或 低明度（深描边）。
    白卡背景 S 低 V 高；灰条 S 低 V 中等 —— 都被排除。
    返回 (x, y, w, h) 或 None。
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


# ── 分类 ───────────────────────────────────────────────────────────────────
def classify_crop(crop_rgb, templates, normalize=True, use_icon_bbox=True):
    """返回 [(label, score), ...] 按 score 降序。"""
    if use_icon_bbox:
        bb = extract_icon_bbox(crop_rgb)
        if bb is not None:
            x, y, w, h = bb
            crop_rgb = crop_rgb[y:y + h, x:x + w]
    q = normalize_tile(crop_rgb) if normalize else cv2.resize(
        crop_rgb, (MATCH_SIZE, MATCH_SIZE), interpolation=cv2.INTER_AREA
    )
    scores = []
    for label, tpl in templates.items():
        res = cv2.matchTemplate(q, tpl, cv2.TM_CCOEFF_NORMED)
        scores.append((label, float(res[0, 0])))
    scores.sort(key=lambda x: -x[1])
    return scores


# ── 瓦片检测 ───────────────────────────────────────────────────────────────
def find_tile_bboxes(img_rgb,
                     w_range=(55, 160),
                     h_range=(60, 180),
                     aspect_range=(0.55, 1.2),
                     board_top_frac=0.12,
                     board_bot_frac=0.95):
    """白卡片检测（亮层，顶层可点击瓦片）。
    HSV 低 S 高 V → 连通域 → 尺寸过滤。
    返回 [(x, y, w, h, 'bright'), ...] 按 y 再 x 排序。
    """
    h_img = img_rgb.shape[0]
    hsv = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2HSV)
    mask = cv2.inRange(hsv, (0, 0, 200), (180, 70, 255))
    # 裁顶/底 UI
    y0 = int(h_img * board_top_frac)
    y1 = int(h_img * board_bot_frac)
    mask[:y0, :] = 0
    mask[y1:, :] = 0
    # 不做 CLOSE —— 瓦片间有深色边框，CLOSE 会把它们连起来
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


# ── 调试可视化 ─────────────────────────────────────────────────────────────
_FONT_CACHE = {}


def _get_font(size=14):
    from PIL import ImageFont
    if size in _FONT_CACHE:
        return _FONT_CACHE[size]
    for fp in ("C:/Windows/Fonts/msyh.ttc", "C:/Windows/Fonts/simhei.ttf",
               "C:/Windows/Fonts/simsun.ttc"):
        try:
            _FONT_CACHE[size] = ImageFont.truetype(fp, size)
            return _FONT_CACHE[size]
        except OSError:
            continue
    _FONT_CACHE[size] = ImageFont.load_default()
    return _FONT_CACHE[size]


def annotate(img_rgb, results):
    """results: list of (x, y, w, h, kind, label, conf)。返回 BGR 标注图。"""
    from PIL import Image, ImageDraw
    pil = Image.fromarray(img_rgb).convert("RGB")
    draw = ImageDraw.Draw(pil)
    font = _get_font(14)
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
        # 白底以便读
        try:
            l, t, r, b = draw.textbbox((tx, ty), text, font=font)
            draw.rectangle([l - 1, t, r + 1, b], fill=(255, 255, 255))
        except Exception:
            pass
        draw.text((tx, ty), text, fill=color, font=font)
    return cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
