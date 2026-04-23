"""RapidOCR 封装. 用 PP-OCR 模型 + ONNX Runtime, 跨游戏通用.

核心 API:
    find_texts(img_rgb, pattern=None, min_score=0.5)
        -> [{text, x, y, w, h, score, center}, ...]

pattern: 正则, 过滤文字. 例如 r"^(开始|继续|重新).*游戏$".
坐标/bbox 在传入的 img 坐标系里, 与 find_ui_button 返回格式对齐 (多了 text 字段).
"""
import re
import threading

import numpy as np

_OCR = None
_OCR_LOCK = threading.Lock()


def _get_ocr():
    """单例, 首次调用时初始化 (首次 ~3s)."""
    global _OCR
    if _OCR is None:
        with _OCR_LOCK:
            if _OCR is None:
                from rapidocr_onnxruntime import RapidOCR
                _OCR = RapidOCR()
    return _OCR


def find_texts(img_rgb, pattern=None, min_score=0.5):
    """OCR + 正则过滤. 返回 dict 列表.

    img_rgb: HxWx3 numpy (RGB or BGR 都行, OCR 对颜色不敏感).
    pattern: 正则字符串或已编译对象; None 则返回全部结果.
    min_score: OCR 置信度下限.
    """
    ocr = _get_ocr()
    out, _ = ocr(img_rgb)
    if not out:
        return []

    pat = None
    if pattern is not None:
        pat = pattern if hasattr(pattern, "search") else re.compile(pattern)

    hits = []
    for box, text, score in out:
        s = float(score)
        if s < min_score:
            continue
        if pat is not None and not pat.search(text):
            continue
        xs = [p[0] for p in box]
        ys = [p[1] for p in box]
        x0, y0 = int(min(xs)), int(min(ys))
        x1, y1 = int(max(xs)), int(max(ys))
        hits.append({
            "text": text,
            "x": x0, "y": y0,
            "w": x1 - x0, "h": y1 - y0,
            "center": ((x0 + x1) // 2, (y0 + y1) // 2),
            "score": s,
        })
    return hits


def find_first_text(img_rgb, pattern, min_score=0.5):
    """正则命中的第一个 (按 score 降序). 没命中返回 None."""
    hits = find_texts(img_rgb, pattern=pattern, min_score=min_score)
    if not hits:
        return None
    hits.sort(key=lambda h: -h["score"])
    return hits[0]
