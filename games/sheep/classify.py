"""YOLO-cls 推理壳. 识别瓦片 → (label, conf).

权重默认 <project_root>/runs/cls/weights/best.pt.
用法:
    from games.sheep.classify import load_classifier, classify_tile
    clf = load_classifier()
    label, conf = classify_tile(clf, tile_rgb)
"""
from pathlib import Path


_DEFAULT_W = Path(__file__).resolve().parents[2] / "runs" / "cls" / "weights" / "best.pt"


def load_classifier(weights_path=None):
    from ultralytics import YOLO
    p = Path(weights_path) if weights_path else _DEFAULT_W
    if not p.exists():
        raise FileNotFoundError(f"权重不存在: {p}")
    return YOLO(str(p))


def classify_tile(model, tile_rgb, imgsz=64):
    """tile_rgb: HxWx3 RGB numpy. 返回 (label:str, conf:float) 或 None."""
    if tile_rgb is None or tile_rgb.size == 0:
        return None
    res = model.predict(tile_rgb, imgsz=imgsz, verbose=False)[0]
    probs = res.probs
    idx = int(probs.top1)
    return res.names[idx], float(probs.top1conf)
