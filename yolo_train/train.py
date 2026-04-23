"""训练 YOLOv8n 检测器. CPU 模式.

超参说明:
  - imgsz=416: 平衡速度/精度, 标准 640 在 CPU 上太慢
  - epochs=30: 合成数据噪声低, 收敛快
  - batch=16: 合成图 640x640 小, 显存够
  - workers=2: Windows 多进程数据加载容易卡, 保守
  - cache=True: 第一个 epoch 后数据全进内存, 后续 epoch 快 3-5 倍
  - project/name: 输出到 runs/detect/train_sheep/
"""
import os
import sys
from pathlib import Path

os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from ultralytics import YOLO

DATA_YAML = "yolo_train/dataset.yaml"
OUT_DIR = "runs/detect"
RUN_NAME = "train_sheep"


def main():
    # 如果 yolov8n.pt 不在本目录, ultralytics 会自动下载到 weights/ 或项目根
    model = YOLO("yolov8n.pt")
    print(f"模型: yolov8n.pt (自动下载如缺)")
    print(f"数据: {DATA_YAML}")
    print(f"输出: {OUT_DIR}/{RUN_NAME}/")

    results = model.train(
        data=DATA_YAML,
        epochs=30,
        imgsz=416,
        batch=16,
        workers=2,
        cache=True,
        device="cpu",
        project=OUT_DIR,
        name=RUN_NAME,
        exist_ok=True,
        verbose=True,
        plots=True,
        patience=15,       # early stop
    )
    print("\n训练结束, 权重:")
    print(f"  best: runs/detect/{RUN_NAME}/weights/best.pt")
    print(f"  last: runs/detect/{RUN_NAME}/weights/last.pt")


if __name__ == "__main__":
    main()
