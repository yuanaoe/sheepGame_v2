"""羊了个羊 模拟器 UI (Tk + PIL) — 像素级复刻真游戏坐标系.

所有逻辑坐标 = 真实截图坐标系 (860×1570), 和 detect.SheepDetector 的输出完全对齐.
显示用 DISPLAY_SCALE 缩小到屏幕可容纳的大小, 点击事件反缩回逻辑坐标.

实机参考: raw/test_000/step_030.png
  - 截图 858×1571
  - BOARD_BBOX (164,360,698,1076) 实检出 63 张卡
  - 单卡 bbox 约 58×59, 菱形/椭圆堆叠, 多层叠压
"""
from __future__ import annotations

import argparse
import math
import random
import sys
import tkinter as tk
from pathlib import Path
from tkinter import ttk

import numpy as np
from PIL import Image, ImageEnhance, ImageFilter, ImageTk

PROJECT_ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(PROJECT_ROOT))

from games.sheep.engine import SLOT_CAPACITY, apply_click

# ---------- 逻辑坐标 (= 真截图像素) ----------
# 来自 games.sheep.detect.py 默认 bbox
BOARD_BBOX = (164, 360, 698, 1076)     # 534 × 716
DRAW_BBOX  = (50, 1076, 815, 1200)     # 765 × 124
SLOT_BBOX  = (50, 1200, 815, 1328)     # 765 × 128
SCREEN_W, SCREEN_H = 858, 1571

# 单卡像素 (实检出中位数 58×59, 取 60×60 方便计算)
TILE_W, TILE_H = 60, 60

# 显示缩放: 原图 858×1571 太大, 0.65 → 557×1021 (屏幕可容纳, 更贴近真实屏大小)
DISPLAY_SCALE = 0.65
CANVAS_W = int(SCREEN_W * DISPLAY_SCALE)
CANVAS_H = int(SCREEN_H * DISPLAY_SCALE)

# 可点判定: 上层 hit 覆盖 ≥ 这面积比 → 不可点
COVER_FRAC_CLICKABLE = 0.30


def D(v: float) -> int:
    """逻辑坐标 → 显示坐标."""
    return int(round(v * DISPLAY_SCALE))


def U(v: float) -> int:
    """显示坐标 → 逻辑坐标."""
    return int(round(v / DISPLAY_SCALE))


def _match_ingame_look(pil_rgba: Image.Image) -> Image.Image:
    """模板直出太亮太鲜艳锐利, 和真实游戏内渲染 (暗+灰+略糊) 不像.
    实测: 模板背景 BGR≈(170,228,214), 游戏内渲染 ≈(143,174,172)
         → 亮度 ×0.82, 饱和度 ×0.55, 再 GaussianBlur 0.7 模拟渲染缩放损失.
    """
    rgb = pil_rgba.convert("RGB")
    rgb = ImageEnhance.Brightness(rgb).enhance(0.82)
    rgb = ImageEnhance.Color(rgb).enhance(0.55)
    rgb = rgb.filter(ImageFilter.GaussianBlur(radius=0.7))
    # 回贴 alpha
    out = Image.new("RGBA", pil_rgba.size)
    out.paste(rgb, (0, 0))
    out.putalpha(pil_rgba.split()[-1])
    return out


def load_tile_images() -> dict[str, Image.Image]:
    """templates/*.png + 背景.png → 合成 RGBA → 真实感调色 → 缩到显示尺寸."""
    bg_path = PROJECT_ROOT / "templates" / "背景.png"
    bg = Image.open(bg_path).convert("RGBA")

    disp_w = D(TILE_W)
    disp_h = D(TILE_H)
    out = {}
    for p in sorted((PROJECT_ROOT / "templates").glob("*.png")):
        name = p.stem
        if "_" in name or name == "背景":
            continue
        tile = Image.open(p).convert("RGBA")
        if tile.size != bg.size:
            tile = tile.resize(bg.size, Image.LANCZOS)
        composed = bg.copy()
        composed.alpha_composite(tile)
        composed = _match_ingame_look(composed)
        out[name] = composed.resize((disp_w, disp_h), Image.LANCZOS)
    return out


# ---------- 关卡生成 (3D 金字塔堆叠) ----------
# 真实数据拟合 (raw/test_000/step_030 实检 63 卡):
#   - 主列 x={280,360,440,520,600} 步 80, 每主列 8-9 tiles
#   - 半步填充列 x={200,240,320,...} 偏移 40, 每列 1-5 tiles
#   - 金字塔形状: 中心堆高, 外圈堆低, 上层 L 居中越往内收
#   - 同 z 层用"砖墙"半步交错: 偶 z 用主格, 奇 z 用 +(40,40) 半步格 (填空隙)
#   - 每 z +1 额外透视偏移 (-3,-4) 模拟 3D 抬升感
GRID_STEP = 80
HALF_STEP = GRID_STEP // 2
PERSP_DX = -3        # 每 z 层额外的透视偏移 x
PERSP_DY = -4        # 每 z 层额外的透视偏移 y


def _ellipse_cells(rows: int, cols: int, fill: float,
                    half_step: bool = False) -> list[tuple[float, float]]:
    """返回 (fr, fc) 浮点网格坐标 (half_step=True 时偏 0.5)."""
    cr = (rows - 1) / 2.0
    cc = (cols - 1) / 2.0
    max_rc = max(cr, 0.5), max(cc, 0.5)
    cells = []
    if half_step:
        row_range = range(rows - 1)
        col_range = range(cols - 1)
        roff = coff = 0.5
    else:
        row_range = range(rows)
        col_range = range(cols)
        roff = coff = 0.0
    for r in row_range:
        for c in col_range:
            fr, fc = r + roff, c + coff
            dy = (fr - cr) / max_rc[0]
            dx = (fc - cc) / max_rc[1]
            if dx * dx + dy * dy <= fill:
                cells.append((fr, fc))
    return cells


def gen_level(tile_names: list[str], n_triples: int, n_layers: int,
              seed: int | None = None) -> dict:
    """3D 金字塔堆叠.

    规则:
      - 分 n_layers 层, 每层是一个椭圆内的 2D 格子集
      - 层 z 的椭圆 fill_frac = 从 0.95 (底) 线性递减到 0.15 (顶) → 越上越小
      - 偶 z 层用主格, 奇 z 层用 +(HALF_STEP, HALF_STEP) 半步格 (砖墙互补)
      - 每 z 层还加累积透视偏移 z*(PERSP_DX, PERSP_DY)
      - 层内 tile 数按金字塔权重分: bottom > top (权重 = n_layers - z)
    """
    rng = random.Random(seed)
    total = n_triples * 3

    bx0, by0, bx1, by1 = BOARD_BBOX
    bw, bh = bx1 - bx0, by1 - by0
    cols = (bw - TILE_W) // GRID_STEP + 1     # 6
    rows = (bh - TILE_H) // GRID_STEP + 1     # 8
    grid_w = (cols - 1) * GRID_STEP + TILE_W
    grid_h = (rows - 1) * GRID_STEP + TILE_H
    base_x = bx0 + (bw - grid_w) // 2
    base_y = by0 + (bh - grid_h) // 2

    # 按金字塔权重分配每层 tile 数
    # weights = [L, L-1, ..., 1] → bottom 重, top 轻
    weights = [n_layers - z for z in range(n_layers)]
    wsum = sum(weights)
    per_layer = [total * w // wsum for w in weights]
    # 修齐到 total
    shortfall = total - sum(per_layer)
    for i in range(shortfall):
        per_layer[i % n_layers] += 1

    # 类: 每类 3 的倍数张
    n_classes = min(len(tile_names), max(6, n_triples // 4))
    chosen = rng.sample(tile_names, n_classes)
    per_class = [n_triples // n_classes] * n_classes
    for i in range(n_triples % n_classes):
        per_class[i] += 1
    deck = []
    for name, k in zip(chosen, per_class):
        deck.extend([name] * (k * 3))
    rng.shuffle(deck)

    board = []
    idx = 0
    for z in range(n_layers):
        # 椭圆 fill: 底 0.95 → 顶 0.15 (越上越小)
        fill = 0.95 - (z / max(1, n_layers - 1)) * 0.80
        use_half = (z % 2 == 1)
        cells = _ellipse_cells(rows, cols, fill, half_step=use_half)
        rng.shuffle(cells)
        want = per_layer[z]
        # 若本层格子不够, 超出部分顺延到下次 (罕见 — 顶层可能出现)
        if len(cells) < want:
            cells = cells + [rng.choice(cells) for _ in range(want - len(cells))] if cells else []
        for i in range(want):
            if idx >= len(deck) or not cells:
                break
            fr, fc = cells[i % len(cells)]
            jx = rng.randint(-2, 2)
            jy = rng.randint(-2, 2)
            x0 = int(round(base_x + fc * GRID_STEP + z * PERSP_DX)) + jx
            y0 = int(round(base_y + fr * GRID_STEP + z * PERSP_DY)) + jy
            x1, y1 = x0 + TILE_W, y0 + TILE_H
            board.append({
                "name": deck[idx],
                "bbox": (x0, y0, x1, y1),
                "center": ((x0 + x1) // 2, (y0 + y1) // 2),
                "z": z, "cls": 0, "conf": 1.0,
            })
            idx += 1
    return {"board": board, "draw": [], "slot": []}


def bbox_area(b): return max(0, b[2] - b[0]) * max(0, b[3] - b[1])


def bbox_intersection(a, b):
    x0 = max(a[0], b[0]); y0 = max(a[1], b[1])
    x1 = min(a[2], b[2]); y1 = min(a[3], b[3])
    return max(0, x1 - x0) * max(0, y1 - y0)


def is_clickable(hit: dict, board: list[dict]) -> bool:
    """两条判定 (任一命中 → 不可点):
      1. 中心点被任一更高 z 的 bbox 包住 (点击中心落在上层, 按的是上层)
      2. 多块上层合并覆盖 (union 面积) 超过 COVER_FRAC_CLICKABLE → 视觉上主要被压
    """
    x0, y0, x1, y1 = hit["bbox"]
    area = (x1 - x0) * (y1 - y0)
    if area <= 0:
        return False
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2

    # 收集所有更高 z 的 hit 的交集区
    higher = [o for o in board if o is not hit and o["z"] > hit["z"]]

    # 1) 中心点判定
    for o in higher:
        ox0, oy0, ox1, oy1 = o["bbox"]
        if ox0 <= cx < ox1 and oy0 <= cy < oy1:
            return False

    # 2) union 覆盖比 (numpy mask, 避免多块上层互相重叠区重复计数)
    if not higher:
        return True
    w, h = x1 - x0, y1 - y0
    mask = np.zeros((h, w), dtype=bool)
    for o in higher:
        ox0, oy0, ox1, oy1 = o["bbox"]
        ix0 = max(0, ox0 - x0); iy0 = max(0, oy0 - y0)
        ix1 = min(w, ox1 - x0); iy1 = min(h, oy1 - y0)
        if ix1 > ix0 and iy1 > iy0:
            mask[iy0:iy1, ix0:ix1] = True
    return (mask.sum() / area) < COVER_FRAC_CLICKABLE


class SimApp:
    def __init__(self, n_triples=20, n_layers=6, seed=None):
        self.n_triples = n_triples
        self.n_layers = n_layers
        self.seed = seed

        self.tile_imgs = load_tile_images()
        self.tile_names = list(self.tile_imgs.keys())

        self.root = tk.Tk()
        self.root.title("羊了个羊 模拟器 (像素复刻真游戏坐标)")

        top = ttk.Frame(self.root)
        top.pack(fill="x", padx=8, pady=4)
        ttk.Button(top, text="重开", command=self.new_game).pack(side="left")
        ttk.Label(top, text=" 种子:").pack(side="left")
        self.seed_var = tk.StringVar(value=str(seed) if seed is not None else "")
        ttk.Entry(top, textvariable=self.seed_var, width=8).pack(side="left")
        ttk.Label(top, text=" triples:").pack(side="left")
        self.tri_var = tk.StringVar(value=str(n_triples))
        ttk.Entry(top, textvariable=self.tri_var, width=4).pack(side="left")
        ttk.Label(top, text=" 层:").pack(side="left")
        self.lay_var = tk.StringVar(value=str(n_layers))
        ttk.Entry(top, textvariable=self.lay_var, width=3).pack(side="left")
        ttk.Label(top, text="  消3:").pack(side="left")
        self.stats_var = tk.StringVar(value="0")
        ttk.Label(top, textvariable=self.stats_var).pack(side="left")
        ttk.Label(top, text="  步:").pack(side="left")
        self.step_var = tk.StringVar(value="0")
        ttk.Label(top, textvariable=self.step_var).pack(side="left")

        self.ev_var = tk.StringVar(value="")
        ttk.Label(self.root, textvariable=self.ev_var, foreground="blue").pack(fill="x", padx=8)

        self.canvas = tk.Canvas(self.root, width=CANVAS_W, height=CANVAS_H,
                                 bg="#a8d080", highlightthickness=0)
        self.canvas.pack(padx=4, pady=4)
        self.canvas.bind("<Button-1>", self.on_click)

        self._tk_imgs: dict[str, ImageTk.PhotoImage] = {
            k: ImageTk.PhotoImage(v) for k, v in self.tile_imgs.items()
        }
        self._dim_imgs: dict[str, ImageTk.PhotoImage] = {}
        for name, pil in self.tile_imgs.items():
            dim = pil.copy()
            overlay = Image.new("RGBA", dim.size, (0, 0, 0, 110))
            dim.alpha_composite(overlay)
            self._dim_imgs[name] = ImageTk.PhotoImage(dim)

        self.state = None
        self.steps = 0
        self.triples = 0
        self.game_over = False
        self.new_game()

    def new_game(self):
        try:
            self.n_triples = int(self.tri_var.get())
            self.n_layers = int(self.lay_var.get())
        except ValueError:
            pass
        s = self.seed_var.get().strip()
        seed = int(s) if s else None
        self.state = gen_level(self.tile_names, self.n_triples, self.n_layers, seed=seed)
        self.steps = 0
        self.triples = 0
        self.game_over = False
        self.step_var.set("0")
        self.stats_var.set("0")
        self.ev_var.set(f"新关: {len(self.state['board'])} 张卡, {self.n_layers} 层")
        self.redraw()

    def redraw(self):
        self.canvas.delete("all")
        # board 区块线
        bx0, by0, bx1, by1 = BOARD_BBOX
        self.canvas.create_rectangle(D(bx0) - 3, D(by0) - 3, D(bx1) + 3, D(by1) + 3,
                                      outline="#a08060", width=2)
        # draw 区块
        dx0, dy0, dx1, dy1 = DRAW_BBOX
        self.canvas.create_rectangle(D(dx0), D(dy0), D(dx1), D(dy1),
                                      outline="#a08060", width=2, fill="#e8dcb0")
        self.canvas.create_text(D((dx0 + dx1) // 2), D(dy0) + 12,
                                 text="抽卡区 (暂空)", fill="#604030",
                                 font=("SimHei", 10))
        # slot 区块
        sx0, sy0, sx1, sy1 = SLOT_BBOX
        slot_w_px = (sx1 - sx0) // SLOT_CAPACITY
        for i in range(SLOT_CAPACITY + 1):
            x = D(sx0 + i * slot_w_px)
            self.canvas.create_line(x, D(sy0), x, D(sy1), fill="#b08850", width=2)
        self.canvas.create_rectangle(D(sx0), D(sy0), D(sx1), D(sy1),
                                      outline="#8a5a30", width=3, fill="#c69860")
        self.canvas.create_text(D((sx0 + sx1) // 2), D(sy0) + 10,
                                 text=f"槽 {len(self.state['slot'])}/{SLOT_CAPACITY}",
                                 fill="#30180c", font=("SimHei", 10, "bold"))

        # 板面卡 — z 从小到大
        for h in sorted(self.state["board"], key=lambda h: h["z"]):
            clickable = is_clickable(h, self.state["board"])
            img = self._tk_imgs[h["name"]] if clickable else self._dim_imgs[h["name"]]
            self.canvas.create_image(D(h["bbox"][0]), D(h["bbox"][1]),
                                      anchor="nw", image=img)

        # draw
        for i, h in enumerate(self.state["draw"]):
            x = D(dx0) + 10 + i * (D(TILE_W) + 4)
            y = D(dy0) + (D(dy1 - dy0) - D(TILE_H)) // 2
            self.canvas.create_image(x, y, anchor="nw", image=self._tk_imgs[h["name"]])

        # slot
        for i, h in enumerate(self.state["slot"]):
            cx = D(sx0 + slot_w_px // 2 + i * slot_w_px)
            cy = D((sy0 + sy1) // 2)
            self.canvas.create_image(cx - D(TILE_W) // 2, cy - D(TILE_H) // 2,
                                      anchor="nw", image=self._tk_imgs[h["name"]])

        if self.game_over:
            self.canvas.create_rectangle(0, 0, CANVAS_W, CANVAS_H,
                                          fill="#000", stipple="gray50")
            self.canvas.create_text(CANVAS_W // 2, CANVAS_H // 2,
                                     text="GAME OVER / 通关\n点 '重开'",
                                     fill="red", font=("SimHei", 22, "bold"),
                                     justify="center")

    def on_click(self, event):
        if self.game_over:
            return
        # 显示坐标 → 逻辑坐标
        lx, ly = U(event.x), U(event.y)
        hit = None
        # 板面: z 高→低取顶层
        for h in sorted(self.state["board"], key=lambda h: -h["z"]):
            x0, y0, x1, y1 = h["bbox"]
            if x0 <= lx <= x1 and y0 <= ly <= y1:
                if is_clickable(h, self.state["board"]):
                    hit = h
                    break
                else:
                    self.ev_var.set(f"[不可点] {h['name']} z={h['z']} 被上层压")
                    return
        if hit is None:
            # draw 区
            dx0, dy0, dx1, dy1 = DRAW_BBOX
            if dx0 <= lx <= dx1 and dy0 <= ly <= dy1:
                for i, h in enumerate(self.state["draw"]):
                    # 抽卡区卡按 UI 顺序排开
                    x_lo = dx0 + U(10 + i * (D(TILE_W) + 4))
                    x_hi = x_lo + TILE_W
                    if x_lo <= lx <= x_hi:
                        hit = h
                        break
            if hit is None:
                return

        self.state, ev = apply_click(self.state, hit, copy_state=True)
        self.steps += 1
        if ev.type == "triple":
            self.triples += 1
        self.step_var.set(str(self.steps))
        self.stats_var.set(str(self.triples))
        msg = f"[{ev.type}] {ev.target_name}  slot {ev.slot_before}→{ev.slot_after}"
        if ev.slot_full:
            msg += "  [槽满]"
        self.ev_var.set(msg)

        if not self.state["board"] and not self.state["draw"]:
            self.ev_var.set(f"*** 通关! 步={self.steps} 消3={self.triples} ***")
            self.game_over = True
        elif ev.game_over:
            self.game_over = True

        self.redraw()

    def run(self):
        self.root.mainloop()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--triples", type=int, default=21, help="总 triples, 卡=×3")
    ap.add_argument("--layers", type=int, default=6)
    ap.add_argument("--seed", type=int, default=None)
    args = ap.parse_args()
    SimApp(n_triples=args.triples, n_layers=args.layers, seed=args.seed).run()


if __name__ == "__main__":
    main()
