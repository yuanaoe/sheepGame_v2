"""从 last.pt 接着训练到 epoch 30."""
import os
os.environ["KMP_DUPLICATE_LIB_OK"] = "TRUE"
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from ultralytics import YOLO

LAST = "runs/detect/runs/detect/train_sheep/weights/last.pt"


def main():
    model = YOLO(LAST)
    print(f"续训: {LAST}")
    model.train(resume=True)
    print("\n续训结束.")


if __name__ == "__main__":
    main()
