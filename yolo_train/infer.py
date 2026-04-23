"""训练完成后, 在 step_138.png 上跑推理, 编号每个命中."""
import os
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from sheep_core.image_utils import imread_u as _imread_u

WEIGHTS = "runs/detect/runs/detect/train_sheep/weights/best.pt"
SRC = "test111/step_138.png"
OUT = "test111/_yolo_detect.png"
CONF = 0.50
IOU = 0.45
BOARD_BBOX = (164, 360, 698, 1076)   # x0, y0, x1, y1 = 534 x 716


def main():
    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    if not Path(WEIGHTS).exists():
        raise FileNotFoundError(f"权重不存在: {WEIGHTS}")

    from ultralytics import YOLO
    model = YOLO(WEIGHTS)
    print(f"加载模型: {WEIGHTS}")
    print(f"类别: {model.names}")

    img = _imread_u(SRC)
    print(f"输入: {SRC} {img.shape}")

    bx0, by0, bx1, by1 = BOARD_BBOX
    crop = img[by0:by1, bx0:bx1]
    print(f"裁切 board: {BOARD_BBOX} -> {crop.shape}")
    res = model.predict(crop, conf=CONF, iou=IOU, imgsz=640, verbose=False)[0]
    boxes = res.boxes
    n = 0 if boxes is None else len(boxes)
    print(f"命中: {n} 个物品 (conf >= {CONF})")

    dbg = img.copy()
    pil = Image.fromarray(cv2.cvtColor(dbg, cv2.COLOR_BGR2RGB))
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/msyh.ttc", 16)
        font_big = ImageFont.truetype("C:/Windows/Fonts/msyh.ttc", 22)
    except Exception:
        font = ImageFont.load_default()
        font_big = font
    draw = ImageDraw.Draw(pil)

    hits = []
    if n > 0:
        xyxy = boxes.xyxy.cpu().numpy()
        # 把 crop 坐标偏回原图
        xyxy[:, 0] += bx0; xyxy[:, 2] += bx0
        xyxy[:, 1] += by0; xyxy[:, 3] += by0
        cls = boxes.cls.cpu().numpy().astype(int)
        conf = boxes.conf.cpu().numpy()
        order = np.argsort(xyxy[:, 1] * 10000 + xyxy[:, 0])
        for i, idx in enumerate(order):
            x0, y0, x1, y1 = xyxy[idx].astype(int)
            c = int(cls[idx])
            s = float(conf[idx])
            name = model.names[c]
            hits.append({"id": i, "cls": c, "name": name,
                         "bbox": [int(x0), int(y0), int(x1), int(y1)],
                         "conf": round(s, 3)})
            draw.rectangle([x0, y0, x1, y1], outline=(255, 0, 0), width=3)
            # 编号 (红字白描边, 无背景)
            draw.text((x0 + 4, y0 - 24), f"#{i:02d}", fill=(255, 0, 0), font=font_big,
                      stroke_width=2, stroke_fill=(255, 255, 255))
            # 标签 (蓝字白底)
            label = f"{name} {s:.2f}"
            draw.rectangle([x0, y1, x0 + 120, y1 + 22], fill=(255, 255, 255))
            draw.text((x0 + 2, y1 + 2), label, fill=(0, 0, 255), font=font)

    # 画 board 外框 (蓝色)
    draw.rectangle([bx0, by0, bx1 - 1, by1 - 1], outline=(0, 128, 255), width=3)
    dbg = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
    cv2.imwrite(OUT, dbg)
    print(f"写出: {OUT}")

    print(f"\n{'#':>3} {'name':>10} {'conf':>6} {'bbox':>20}")
    for h in hits:
        x0, y0, x1, y1 = h["bbox"]
        print(f"{h['id']:>3d} {h['name']:>10} {h['conf']:>.3f} "
              f"({x0:>3d},{y0:>3d})-({x1:>3d},{y1:>3d})")


if __name__ == "__main__":
    main()
