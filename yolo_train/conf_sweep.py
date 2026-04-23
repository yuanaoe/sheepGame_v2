"""conf 阈值扫描: 对三张测试图, 列出不同阈值下的命中数 + 哪些被过滤."""
import os
import sys
from pathlib import Path
import cv2
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from sheep_core.image_utils import imread_u as _imread_u

WEIGHTS = "runs/detect/runs/detect/train_sheep/weights/best.pt"
SRC_DIR = "test111"
IOU = 0.45
BOARD_BBOX = (164, 360, 698, 1076)
THRESHOLDS = [0.25, 0.50, 0.70, 0.80, 0.90]


def main():
    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    from ultralytics import YOLO
    model = YOLO(WEIGHTS)

    srcs = sorted(Path(SRC_DIR).glob("step_*.png"))
    print(f"{'image':<16} {'total':>6} " + " ".join(f"{t:>5.2f}" for t in THRESHOLDS))
    print("-" * 60)

    bx0, by0, bx1, by1 = BOARD_BBOX
    for src in srcs:
        img = _imread_u(str(src))
        crop = img[by0:by1, bx0:bx1]
        res = model.predict(crop, conf=THRESHOLDS[0], iou=IOU, imgsz=640, verbose=False)[0]
        conf = res.boxes.conf.cpu().numpy() if res.boxes is not None else np.array([])
        total = len(conf)
        counts = [int((conf >= t).sum()) for t in THRESHOLDS]
        print(f"{src.name:<16} {total:>6d} " + " ".join(f"{c:>5d}" for c in counts))

    print("\n--- 044 的每个命中按 conf 排序 (看哪些在阈值边缘) ---")
    img = _imread_u(str(Path(SRC_DIR) / "step_044.png"))
    crop = img[by0:by1, bx0:bx1]
    res = model.predict(crop, conf=0.25, iou=IOU, imgsz=640, verbose=False)[0]
    if res.boxes is not None:
        conf = res.boxes.conf.cpu().numpy()
        cls_arr = res.boxes.cls.cpu().numpy().astype(int)
        order = np.argsort(conf)
        for rank, idx in enumerate(order):
            name = model.names[int(cls_arr[idx])]
            print(f"  rank {rank:>2d}  {name:>8s}  conf={conf[idx]:.3f}")


if __name__ == "__main__":
    main()
