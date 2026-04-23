"""羊了个羊 物品检测器 (YOLO-det).

用法:
    from games.sheep.detect import SheepDetector
    det = SheepDetector()
    hits = det.detect(img)      # img: full-screen BGR numpy array
    # hits: [{cls, name, bbox, conf, center}]
"""
import os
from pathlib import Path

import numpy as np

# ---------- 可调参数 ----------
_PROJECT_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_WEIGHTS = _PROJECT_ROOT / "runs/detect/runs/detect/train_sheep/weights/best.pt"
DEFAULT_BOARD_BBOX = (164, 360, 698, 1076)   # 见 feedback_board_bbox_bottom
DEFAULT_SLOT_BBOX = (50, 1200, 815, 1328)    # 底部 7 格木架槽区
DEFAULT_DRAW_BBOX = (50, 1076, 815, 1200)    # 板底~槽顶之间: 抽卡区 / 独立卡暂存
DEFAULT_CONF = 0.50
DEFAULT_IOU = 0.45
DEFAULT_IMGSZ = 640
SLOT_CAPACITY = 7


class SheepDetector:
    def __init__(self, weights=None, board_bbox=None, slot_bbox=None, draw_bbox=None,
                 conf=DEFAULT_CONF, iou=DEFAULT_IOU, imgsz=DEFAULT_IMGSZ):
        os.environ.setdefault("KMP_DUPLICATE_LIB_OK", "TRUE")
        weights = Path(weights) if weights else DEFAULT_WEIGHTS
        if not weights.exists():
            raise FileNotFoundError(f"YOLO 权重不存在: {weights}")
        from ultralytics import YOLO
        self.model = YOLO(str(weights))
        self.names = self.model.names
        self.board_bbox = board_bbox or DEFAULT_BOARD_BBOX
        self.slot_bbox = slot_bbox or DEFAULT_SLOT_BBOX
        self.draw_bbox = draw_bbox or DEFAULT_DRAW_BBOX
        self.conf = conf
        self.iou = iou
        self.imgsz = imgsz

    def _detect_in(self, img, bbox):
        """在指定 bbox 区域内推理, 返回命中 (坐标偏回全屏)."""
        bx0, by0, bx1, by1 = bbox
        H, W = img.shape[:2]
        if (H, W) == (by1 - by0, bx1 - bx0):
            crop = img; ox, oy = 0, 0
        else:
            crop = img[by0:by1, bx0:bx1]
            ox, oy = bx0, by0

        res = self.model.predict(crop, conf=self.conf, iou=self.iou,
                                 imgsz=self.imgsz, verbose=False)[0]
        boxes = res.boxes
        if boxes is None or len(boxes) == 0:
            return []

        xyxy = boxes.xyxy.cpu().numpy()
        xyxy[:, 0] += ox; xyxy[:, 2] += ox
        xyxy[:, 1] += oy; xyxy[:, 3] += oy
        cls_arr = boxes.cls.cpu().numpy().astype(int)
        conf_arr = boxes.conf.cpu().numpy()

        order = np.argsort(xyxy[:, 1] * 10000 + xyxy[:, 0])
        hits = []
        for idx in order:
            x0, y0, x1, y1 = xyxy[idx].astype(int)
            hits.append({
                "cls": int(cls_arr[idx]),
                "name": self.names[int(cls_arr[idx])],
                "bbox": (int(x0), int(y0), int(x1), int(y1)),
                "conf": float(conf_arr[idx]),
                "center": ((int(x0) + int(x1)) // 2, (int(y0) + int(y1)) // 2),
            })
        return hits

    def detect(self, img):
        """在 board_bbox 内检测方阵物品."""
        return self._detect_in(img, self.board_bbox)

    def detect_slot(self, img):
        """在 slot_bbox 内检测槽位物品 (底部 7 格)."""
        return self._detect_in(img, self.slot_bbox)

    def detect_draw(self, img):
        """在 draw_bbox 内检测抽卡区物品 (板底~槽顶之间)."""
        return self._detect_in(img, self.draw_bbox)

    def detect_all(self, img):
        """一次拿到 {board, draw, slot, ...}. 3 区合并为 1 次 YOLO 推理, 按 center 分桶."""
        def _in(cx, cy, bb):
            return bb[0] <= cx < bb[2] and bb[1] <= cy < bb[3]

        # 联合 bbox: 包住 board / draw / slot 三区, 一次推理
        bbs = (self.board_bbox, self.draw_bbox, self.slot_bbox)
        union = (min(b[0] for b in bbs), min(b[1] for b in bbs),
                 max(b[2] for b in bbs), max(b[3] for b in bbs))
        all_hits = self._detect_in(img, union)

        board, draw, slot = [], [], []
        for h in all_hits:
            cx, cy = h["center"]
            if _in(cx, cy, self.board_bbox):
                board.append(h)
            elif _in(cx, cy, self.draw_bbox):
                draw.append(h)
            elif _in(cx, cy, self.slot_bbox):
                slot.append(h)

        slot = sorted(slot, key=lambda h: h["center"][0])
        draw = sorted(draw, key=lambda h: h["center"][0])
        return {
            "board": board,
            "draw": draw,
            "slot": slot,
            "slot_names": [h["name"] for h in slot],
            "draw_names": [h["name"] for h in draw],
            "slot_count": len(slot),
            "draw_count": len(draw),
        }


if __name__ == "__main__":
    # 冒烟测试
    from sheep_core.image_utils import imread_u

    os.chdir(_PROJECT_ROOT)
    det = SheepDetector()
    print(f"模型类别: {det.names}")
    print(f"阈值: conf>={det.conf}, iou={det.iou}")
    print(f"BOARD={det.board_bbox}  DRAW={det.draw_bbox}  SLOT={det.slot_bbox}")

    for name in ["step_138.png", "step_044.png", "step_007.png"]:
        img = imread_u(f"test111/{name}")
        if img is None:
            print(f"  skip {name} (not found)")
            continue
        r = det.detect_all(img)
        print(f"\n=== {name}: board {len(r['board'])}, "
              f"draw {r['draw_count']}, slot {r['slot_count']}/7 ===")
        print(f"  draw: {r['draw_names']}  slot: {r['slot_names']}")
