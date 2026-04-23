"""只标出 step_044 置信度最低的 10 个命中."""
import os
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from sheep_core.image_utils import imread_u as _imread_u

WEIGHTS = "runs/detect/runs/detect/train_sheep/weights/best.pt"
SRC = "test111/step_044.png"
OUT = "test111/_yolo_044_low10.png"
CONF = 0.25
IOU = 0.45
BOARD_BBOX = (164, 360, 698, 1076)
TOP_N = 10


def main():
    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    from ultralytics import YOLO
    model = YOLO(WEIGHTS)

    img = _imread_u(SRC)
    bx0, by0, bx1, by1 = BOARD_BBOX
    crop = img[by0:by1, bx0:bx1]
    res = model.predict(crop, conf=CONF, iou=IOU, imgsz=640, verbose=False)[0]
    boxes = res.boxes
    n = 0 if boxes is None else len(boxes)
    print(f"总命中: {n}, 标出最低 {TOP_N}")

    xyxy = boxes.xyxy.cpu().numpy()
    xyxy[:, 0] += bx0; xyxy[:, 2] += bx0
    xyxy[:, 1] += by0; xyxy[:, 3] += by0
    cls_arr = boxes.cls.cpu().numpy().astype(int)
    conf_arr = boxes.conf.cpu().numpy()

    # 选置信度最低的 TOP_N
    low_idx = np.argsort(conf_arr)[:TOP_N]

    pil = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
    font = ImageFont.truetype("C:/Windows/Fonts/msyh.ttc", 16)
    font_big = ImageFont.truetype("C:/Windows/Fonts/msyh.ttc", 22)
    draw = ImageDraw.Draw(pil)

    # 按 y,x 排序编号 (视觉顺序)
    low_sorted = sorted(low_idx, key=lambda i: (xyxy[i, 1], xyxy[i, 0]))
    for rank, idx in enumerate(low_sorted):
        x0, y0, x1, y1 = xyxy[idx].astype(int)
        c = int(cls_arr[idx]); s = float(conf_arr[idx])
        name = model.names[c]
        print(f"  #{rank:02d} {name:>8} {s:.3f} ({x0},{y0})-({x1},{y1})")
        draw.rectangle([x0, y0, x1, y1], outline=(255, 0, 0), width=3)
        draw.text((x0 + 4, y0 - 24), f"#{rank:02d}", fill=(255, 0, 0), font=font_big,
                  stroke_width=2, stroke_fill=(255, 255, 255))
        label = f"{name} {s:.2f}"
        draw.rectangle([x0, y1, x0 + 120, y1 + 22], fill=(255, 255, 255))
        draw.text((x0 + 2, y1 + 2), label, fill=(0, 0, 255), font=font)

    draw.rectangle([bx0, by0, bx1 - 1, by1 - 1], outline=(0, 128, 255), width=3)
    dbg = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
    cv2.imwrite(OUT, dbg)
    print(f"\n写出: {OUT}")


if __name__ == "__main__":
    main()
