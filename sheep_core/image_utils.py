"""图像 I/O / alpha 合成 / 归一化 / 中文字体. 所有游戏通用, 不含羊了个羊特定常量."""
import cv2
import numpy as np


def imread_u(path):
    """中文路径 cv2.imread 有坑, 用 imdecode 绕开. 返回 BGR(A)."""
    arr = np.fromfile(str(path), dtype=np.uint8)
    return cv2.imdecode(arr, cv2.IMREAD_UNCHANGED)


def alpha_to_white(img):
    """RGBA → RGB 白底合成. 原图是透明 PNG 时用."""
    if img.ndim == 3 and img.shape[2] == 4:
        alpha = img[:, :, 3:4].astype(np.float32) / 255.0
        bgr = img[:, :, :3].astype(np.float32)
        white = np.ones_like(bgr) * 255.0
        out = alpha * bgr + (1 - alpha) * white
        return out.astype(np.uint8)
    return img[:, :, :3]


def normalize_tile(crop_rgb, size=96):
    """消除暗化/饱和度降低: V 和 S 做 min-max 拉伸, resize 到 size."""
    img = cv2.resize(crop_rgb, (size, size), interpolation=cv2.INTER_AREA)
    hsv = cv2.cvtColor(img, cv2.COLOR_RGB2HSV).astype(np.float32)
    for c in (1, 2):  # S, V
        ch = hsv[:, :, c]
        lo, hi = float(ch.min()), float(ch.max())
        if hi - lo > 5:
            hsv[:, :, c] = (ch - lo) * 255.0 / (hi - lo)
    hsv = np.clip(hsv, 0, 255).astype(np.uint8)
    return cv2.cvtColor(hsv, cv2.COLOR_HSV2RGB)


_FONT_CACHE = {}


def get_font(size=14):
    """中文字体, PIL ImageFont. Windows 自带的微软雅黑/黑体/宋体优先."""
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
