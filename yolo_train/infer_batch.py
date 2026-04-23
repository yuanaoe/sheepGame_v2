"""对 test111/step_*.png 批量推理, 每张出一个 _yolo_detect_NNN.png."""
import os
import sys
from pathlib import Path
import re
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from sheep_core.image_utils import imread_u as _imread_u

WEIGHTS = "runs/detect/runs/detect/train_sheep/weights/best.pt"
SRC_DIR = "test111"
CONF = 0.50
IOU = 0.45
BOARD_BBOX = (164, 360, 698, 1076)


def run_one(model, src_path, out_path):
    img = _imread_u(src_path)
    bx0, by0, bx1, by1 = BOARD_BBOX
    crop = img[by0:by1, bx0:bx1]
    res = model.predict(crop, conf=CONF, iou=IOU, imgsz=640, verbose=False)[0]
    boxes = res.boxes
    n = 0 if boxes is None else len(boxes)

    pil = Image.fromarray(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))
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
        xyxy[:, 0] += bx0; xyxy[:, 2] += bx0
        xyxy[:, 1] += by0; xyxy[:, 3] += by0
        cls_arr = boxes.cls.cpu().numpy().astype(int)
        conf = boxes.conf.cpu().numpy()
        order = np.argsort(xyxy[:, 1] * 10000 + xyxy[:, 0])
        for i, idx in enumerate(order):
            x0, y0, x1, y1 = xyxy[idx].astype(int)
            c = int(cls_arr[idx]); s = float(conf[idx])
            name = model.names[c]
            hits.append({"id": i, "name": name, "conf": round(s, 3),
                         "bbox": [int(x0), int(y0), int(x1), int(y1)]})
            draw.rectangle([x0, y0, x1, y1], outline=(255, 0, 0), width=3)
            draw.text((x0 + 4, y0 - 24), f"#{i:02d}", fill=(255, 0, 0), font=font_big,
                      stroke_width=2, stroke_fill=(255, 255, 255))
            label = f"{name} {s:.2f}"
            draw.rectangle([x0, y1, x0 + 120, y1 + 22], fill=(255, 255, 255))
            draw.text((x0 + 2, y1 + 2), label, fill=(0, 0, 255), font=font)

    draw.rectangle([bx0, by0, bx1 - 1, by1 - 1], outline=(0, 128, 255), width=3)
    dbg = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
    cv2.imwrite(out_path, dbg)
    return hits, n


def main():
    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    if not Path(WEIGHTS).exists():
        raise FileNotFoundError(f"权重不存在: {WEIGHTS}")

    from ultralytics import YOLO
    model = YOLO(WEIGHTS)

    srcs = sorted(Path(SRC_DIR).glob("step_*.png"))
    print(f"找到 {len(srcs)} 张测试图")
    for src in srcs:
        m = re.search(r"step_(\d+)", src.stem)
        tag = m.group(1) if m else src.stem
        out = f"{SRC_DIR}/_yolo_detect_{tag}.png"
        hits, n = run_one(model, str(src), out)
        print(f"\n=== {src.name} -> {out} ({n} 命中) ===")
        for h in hits:
            x0, y0, x1, y1 = h["bbox"]
            print(f"  #{h['id']:02d} {h['name']:>8} {h['conf']:.3f} "
                  f"({x0:>3d},{y0:>4d})-({x1:>3d},{y1:>4d})")


if __name__ == "__main__":
    main()
