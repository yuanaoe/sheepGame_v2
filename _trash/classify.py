"""
YOLO-cls 推理壳。识别瓦片图 → (label, conf)。

使用:
    from classify import load_classifier, classify_tile
    clf = load_classifier()                       # 默认加载 runs/cls/weights/best.pt
    label, conf = classify_tile(clf, tile_rgb)
"""
from pathlib import Path
import numpy as np


_DEFAULT_W = Path(__file__).parent / "runs" / "cls" / "weights" / "best.pt"


def load_classifier(weights_path=None):
    from ultralytics import YOLO
    p = Path(weights_path) if weights_path else _DEFAULT_W
    if not p.exists():
        raise FileNotFoundError(f"权重不存在: {p}")
    return YOLO(str(p))


def classify_tile(model, tile_rgb, imgsz=64):
    """tile_rgb: HxWx3 RGB numpy。返回 (label:str, conf:float) 或 None。"""
    if tile_rgb is None or tile_rgb.size == 0:
        return None
    res = model.predict(tile_rgb, imgsz=imgsz, verbose=False)[0]
    probs = res.probs
    idx = int(probs.top1)
    return res.names[idx], float(probs.top1conf)
