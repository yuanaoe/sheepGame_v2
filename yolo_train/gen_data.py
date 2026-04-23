"""合成 YOLO 检测训练集.

思路:
  - 画布 640x640, 模拟游戏方阵区
  - 背景: 从 step_138 抠出的草地小 patch tile, 加轻度噪声
  - 每张图放 n∈[6,14] 张"卡+物品" — 先贴 templates/背景.png 的白卡, 再贴物品, 两者 alpha 已对齐
  - 布局: 错位网格 (cell ~80x90, 偏移 20-40 像素), 后放的会遮挡先放的 30-70%
  - bbox: 从每个物品的 alpha mask 减去后续放置物品的 alpha mask, 得到"可见部分"的 bbox
  - 保留规则: 可见 fg 像素 / 原 fg 像素 >= 0.25 (用户明确: 至少 1/4 可见, 否则视为不可见)
  - YOLO 格式: class cx cy w h (都是归一化坐标)
"""
import os
import sys
import random
import shutil
from pathlib import Path
import cv2
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from sheep_core.image_utils import imread_u as _imread_u

TEMPLATE_DIR = "templates"
EXCLUDE = {"背景"}
CARD_PATH = "templates/背景.png"
BG_DIR = "yolo_train"
OUT_ROOT = "yolo_train/dataset"
CANVAS = 640
N_TRAIN = 500
N_VAL = 100
MIN_ITEMS = 6
MAX_ITEMS = 14
MIN_VIS_RATIO = 0.25

SEED = 42


def imwrite_u(path, img):
    ext = os.path.splitext(path)[1]
    ok, buf = cv2.imencode(ext, img)
    if not ok:
        raise RuntimeError(f"encode 失败: {path}")
    buf.tofile(path)


def load_items():
    """返回 [(cls_idx, name, rgba)], 只加载 16 个原模板."""
    items = []
    for p in sorted(Path(TEMPLATE_DIR).glob("*.png")):
        if p.stem in EXCLUDE:
            continue
        if "_" in p.stem:
            continue
        rgba = _imread_u(str(p))
        if rgba is None or rgba.ndim != 3 or rgba.shape[2] != 4:
            continue
        items.append((len(items), p.stem, rgba))
    return items


def load_card():
    rgba = _imread_u(CARD_PATH)
    if rgba is None:
        raise RuntimeError(f"找不到卡模板 {CARD_PATH}")
    return rgba


def load_bgs():
    """加载若干草地背景 patch, tile 用."""
    bgs = []
    for p in Path(BG_DIR).glob("_bg_*.png"):
        img = cv2.imread(str(p))
        if img is not None:
            bgs.append(img)
    if not bgs:
        # fallback: 纯色草地
        bg = np.full((128, 128, 3), (120, 220, 180), dtype=np.uint8)
        bgs = [bg]
    return bgs


def make_canvas(bgs):
    bg = random.choice(bgs)
    h, w = bg.shape[:2]
    tiles_y = CANVAS // h + 2
    tiles_x = CANVAS // w + 2
    big = np.tile(bg, (tiles_y, tiles_x, 1))[:CANVAS, :CANVAS]
    # 轻度 HSV 扰动
    hsv = cv2.cvtColor(big, cv2.COLOR_BGR2HSV).astype(np.int32)
    hsv[..., 0] = (hsv[..., 0] + random.randint(-3, 3)) % 180
    hsv[..., 1] = np.clip(hsv[..., 1] + random.randint(-15, 15), 0, 255)
    hsv[..., 2] = np.clip(hsv[..., 2] + random.randint(-15, 15), 0, 255)
    big = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
    # 加少量噪声
    noise = np.random.randint(-6, 7, size=big.shape, dtype=np.int16)
    big = np.clip(big.astype(np.int16) + noise, 0, 255).astype(np.uint8)
    return big


def paste_alpha(canvas, rgba, x, y):
    """把 rgba (H, W, 4) 以 (x, y) 左上角贴到 canvas, alpha 混合.
    canvas 被原地改写. 返回 (clipped_bbox, clipped_mask) — mask 是 rgba 在 canvas 坐标下的前景 mask.
    """
    H, W = canvas.shape[:2]
    th, tw = rgba.shape[:2]
    x0 = max(0, x); y0 = max(0, y)
    x1 = min(W, x + tw); y1 = min(H, y + th)
    if x1 <= x0 or y1 <= y0:
        return None, None
    sx0 = x0 - x; sy0 = y0 - y
    sx1 = sx0 + (x1 - x0); sy1 = sy0 + (y1 - y0)
    tile = rgba[sy0:sy1, sx0:sx1]
    alpha = tile[..., 3:4].astype(np.float32) / 255.0
    canvas[y0:y1, x0:x1] = (
        canvas[y0:y1, x0:x1].astype(np.float32) * (1 - alpha)
        + tile[..., :3].astype(np.float32) * alpha
    ).astype(np.uint8)
    # 整块 mask (canvas 尺寸)
    mask = np.zeros((H, W), dtype=np.uint8)
    mask[y0:y1, x0:x1] = (alpha[..., 0] > 0.5).astype(np.uint8)
    return (x0, y0, x1, y1), mask


def place_positions(n):
    """返回 n 个 cell 中心 (cx, cy). 错位网格, 保证相互有重叠可能."""
    positions = []
    # 网格: 3-4 列, 4-5 行, cell ~120x135 (与卡同尺寸)
    cols = random.choice([3, 4, 5])
    rows = random.choice([3, 4, 5])
    margin_x = (CANVAS - cols * 100) // 2
    margin_y = (CANVAS - rows * 110) // 2
    cells = []
    for r in range(rows):
        for c in range(cols):
            cx = margin_x + c * 100 + 60 + random.randint(-20, 20)
            cy = margin_y + r * 110 + 67 + random.randint(-15, 15)
            cells.append((cx, cy))
    random.shuffle(cells)
    return cells[:n]


def gen_one(items, card, bgs):
    """合成一张图, 返回 (canvas_bgr, labels [(cls, cx, cy, w, h) normalized])."""
    canvas = make_canvas(bgs)
    n = random.randint(MIN_ITEMS, MAX_ITEMS)
    positions = place_positions(n)

    placed = []  # 每项: dict{cls, x, y, card_mask_canvas, item_fg_canvas (item-only fg, 不含卡)}
    for (cx, cy) in positions:
        cls_idx, name, rgba = random.choice(items)
        scale = random.uniform(0.9, 1.1)
        sh = int(card.shape[0] * scale)
        sw = int(card.shape[1] * scale)
        card_s = cv2.resize(card, (sw, sh), interpolation=cv2.INTER_AREA)
        item_s = cv2.resize(rgba, (sw, sh), interpolation=cv2.INTER_AREA)

        x = cx - sw // 2
        y = cy - sh // 2

        # 贴卡
        _, _ = paste_alpha(canvas, card_s, x, y)
        # 贴物品
        _, item_mask = paste_alpha(canvas, item_s, x, y)
        if item_mask is None:
            continue

        # 卡遮挡用整张卡的 alpha mask (下层物品的可见性取决于上层卡是否覆盖)
        alpha_card = card_s[..., 3] > 128
        H, W = canvas.shape[:2]
        card_mask = np.zeros((H, W), dtype=np.uint8)
        x0 = max(0, x); y0 = max(0, y)
        x1 = min(W, x + sw); y1 = min(H, y + sh)
        if x1 > x0 and y1 > y0:
            sx0 = x0 - x; sy0 = y0 - y
            sx1 = sx0 + (x1 - x0); sy1 = sy0 + (y1 - y0)
            card_mask[y0:y1, x0:x1] = alpha_card[sy0:sy1, sx0:sx1].astype(np.uint8)

        placed.append({
            "cls": cls_idx, "name": name,
            "item_fg": item_mask,          # 物品像素 (用来算可见)
            "card_mask": card_mask,        # 整卡 mask (用来遮挡下层)
        })

    # 遮挡: 后放的卡遮住先放的物品
    labels = []
    H, W = canvas.shape[:2]
    for i, p in enumerate(placed):
        vis = p["item_fg"].copy().astype(bool)
        for j in range(i + 1, len(placed)):
            vis &= ~placed[j]["card_mask"].astype(bool)
        vis_n = int(vis.sum())
        orig_n = int(p["item_fg"].sum())
        if orig_n == 0:
            continue
        if vis_n / orig_n < MIN_VIS_RATIO:
            continue
        ys, xs = vis.nonzero()
        if len(xs) == 0:
            continue
        x0v, y0v = xs.min(), ys.min()
        x1v, y1v = xs.max() + 1, ys.max() + 1
        cx = (x0v + x1v) / 2 / W
        cy = (y0v + y1v) / 2 / H
        bw = (x1v - x0v) / W
        bh = (y1v - y0v) / H
        if bw < 0.02 or bh < 0.02:
            continue
        labels.append((p["cls"], cx, cy, bw, bh))

    return canvas, labels


def main():
    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    random.seed(SEED)
    np.random.seed(SEED)

    items = load_items()
    card = load_card()
    bgs = load_bgs()
    print(f"{len(items)} 类物品, {len(bgs)} 种背景 patch, 卡 {card.shape}")
    for cls_idx, name, _ in items:
        print(f"  cls {cls_idx}: {name}")

    # 清理已有 dataset
    ds = Path(OUT_ROOT)
    for sub in ["images/train", "images/val", "labels/train", "labels/val"]:
        d = ds / sub
        if d.exists():
            shutil.rmtree(d)
        d.mkdir(parents=True, exist_ok=True)

    # 写 classes.txt (调试用)
    with open(ds / "classes.txt", "w", encoding="utf-8") as f:
        for _, name, _ in items:
            f.write(name + "\n")

    totals = {"train": 0, "val": 0}
    label_counts = {i: 0 for i in range(len(items))}

    for split, n_imgs in [("train", N_TRAIN), ("val", N_VAL)]:
        for i in range(n_imgs):
            while True:
                canvas, labels = gen_one(items, card, bgs)
                if labels:
                    break
            img_path = ds / "images" / split / f"syn_{i:04d}.png"
            lbl_path = ds / "labels" / split / f"syn_{i:04d}.txt"
            imwrite_u(str(img_path), canvas)
            with open(lbl_path, "w") as f:
                for cls, cx, cy, w, h in labels:
                    f.write(f"{cls} {cx:.6f} {cy:.6f} {w:.6f} {h:.6f}\n")
                    label_counts[cls] += 1
            totals[split] += len(labels)

    print(f"\n合成完成: train={N_TRAIN} 图 ({totals['train']} 框), "
          f"val={N_VAL} 图 ({totals['val']} 框)")
    print("每类框数:")
    for cls_idx, name, _ in items:
        print(f"  {cls_idx:>2d} {name:>8s}: {label_counts[cls_idx]}")

    # 写 dataset.yaml
    yaml_path = Path("yolo_train/dataset.yaml")
    # 全是中文 label, yaml 里 UTF-8 保存
    lines = [
        f"path: {os.path.abspath(OUT_ROOT)}".replace("\\", "/"),
        "train: images/train",
        "val: images/val",
        "names:",
    ]
    for cls_idx, name, _ in items:
        lines.append(f"  {cls_idx}: {name}")
    yaml_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"\n写出 dataset.yaml: {yaml_path}")


if __name__ == "__main__":
    main()
