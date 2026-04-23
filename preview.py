"""羊了个羊 静态预览: 层级堆叠 (只渲染, 不交互).

数据模型 (按用户 2026-04-22 定义):
  每个瓦片属性:
    - center / bbox   坐标
    - layer           层数标签 (整数; 约定: 小=上, 大=下; 最底=N)
    - is_blocked(board) → bool
        规则: 当前层数 = min(存活瓦片的 layer).
              tile.layer == current_layer → 不被遮挡 (可点).
              否则被遮挡 (不可点).
              某层全清空后, current_layer 自然跳到下一层 (min 变大).

堆叠规则 (upper on lower):
  若瓦片位于 layer k (k < N), 它的 **左上角** 坐标 = 下一层某瓦片的 **中心** 坐标.
  即 bbox_upper.top_left == tile_on_(k+1).center
"""
from __future__ import annotations

import random
import sys
from pathlib import Path

from PIL import Image, ImageDraw

PROJECT_ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(PROJECT_ROOT))

import sim_ui
from sim_ui import (
    BOARD_BBOX, DRAW_BBOX, SLOT_BBOX, SCREEN_W, SCREEN_H,
    TILE_W, TILE_H, GRID_STEP, DISPLAY_SCALE, D,
    _ellipse_cells, load_tile_images,
)


# ---------- 层级模型 ----------

def current_layer(board: list[dict]) -> int | None:
    """活跃瓦片里最小的 layer 值. 没瓦片返回 None."""
    if not board:
        return None
    return min(t["layer"] for t in board)


def is_blocked(tile: dict, board: list[dict]) -> bool:
    """规则: tile.layer == current_layer → 不遮挡; 否则遮挡."""
    cur = current_layer(board)
    if cur is None:
        return True
    return tile["layer"] != cur


# ---------- 生成 ----------

def _bottom_cells(n_tiles: int, rng: random.Random) -> list[tuple[float, float]]:
    """底层格子: 在 BOARD 内按椭圆 mask 选出 n_tiles 个主格子位置 (fr, fc)."""
    bx0, by0, bx1, by1 = BOARD_BBOX
    bw, bh = bx1 - bx0, by1 - by0
    cols = (bw - TILE_W) // GRID_STEP + 1
    rows = (bh - TILE_H) // GRID_STEP + 1
    cells = _ellipse_cells(rows, cols, fill=0.95, half_step=False)
    rng.shuffle(cells)
    if len(cells) < n_tiles:
        cells += [rng.choice(cells) for _ in range(n_tiles - len(cells))]
    return cells[:n_tiles]


def _grid_to_xy(fr: float, fc: float) -> tuple[int, int]:
    bx0, by0, bx1, by1 = BOARD_BBOX
    bw, bh = bx1 - bx0, by1 - by0
    cols = (bw - TILE_W) // GRID_STEP + 1
    rows = (bh - TILE_H) // GRID_STEP + 1
    grid_w = (cols - 1) * GRID_STEP + TILE_W
    grid_h = (rows - 1) * GRID_STEP + TILE_H
    base_x = bx0 + (bw - grid_w) // 2
    base_y = by0 + (bh - grid_h) // 2
    return int(round(base_x + fc * GRID_STEP)), int(round(base_y + fr * GRID_STEP))


def _make_tile(name: str, x0: int, y0: int, layer: int) -> dict:
    x1, y1 = x0 + TILE_W, y0 + TILE_H
    return {
        "name": name,
        "bbox": (x0, y0, x1, y1),
        "center": ((x0 + x1) // 2, (y0 + y1) // 2),
        "layer": layer,
    }


def gen_layered(tile_names: list[str], layer_counts: dict[int, int],
                 seed: int | None = None) -> dict:
    """layer_counts: {layer_num: count}. 最大 layer = 底 (最大者), 最小 layer = 顶.

    底层: 按 BOARD 椭圆 mask 主格布点.
    上层 (layer k, k < N): 每张左上角 = 下层 (layer k+1) 某瓦片中心. 规则 #3.
    """
    rng = random.Random(seed)
    total = sum(layer_counts.values())

    # 类/花色: 3 倍数拼齐, 够凑三
    n_triples = max(1, total // 3)
    n_classes = min(len(tile_names), max(4, n_triples // 2))
    chosen = rng.sample(tile_names, n_classes)
    per_class = [n_triples // n_classes] * n_classes
    for i in range(n_triples % n_classes):
        per_class[i] += 1
    deck = []
    for n, k in zip(chosen, per_class):
        deck.extend([n] * (k * 3))
    while len(deck) < total:
        deck.append(rng.choice(tile_names))
    rng.shuffle(deck)

    board: list[dict] = []
    idx = 0

    max_layer = max(layer_counts)  # 底

    # 1) 底层 (layer = max_layer)
    cnt_bot = layer_counts.get(max_layer, 0)
    cells = _bottom_cells(cnt_bot, rng)
    for fr, fc in cells:
        x0, y0 = _grid_to_xy(fr, fc)
        board.append(_make_tile(deck[idx], x0, y0, max_layer))
        idx += 1

    # 2) 上层 (从深到浅: max-1, max-2, ..., 1)
    for L in range(max_layer - 1, 0, -1):
        cnt = layer_counts.get(L, 0)
        if cnt == 0:
            continue
        supports = [t for t in board if t["layer"] == L + 1]
        rng.shuffle(supports)
        for i in range(cnt):
            supp = supports[i % len(supports)]
            cx, cy = supp["center"]
            # 规则 #3: 上层左上角 == 下层中心
            board.append(_make_tile(deck[idx], cx, cy, L))
            idx += 1

    return {"board": board, "draw": [], "slot": []}


# ---------- 渲染 ----------

def render(state: dict, tile_imgs: dict, out_path: Path,
           annotate_layer: bool = False) -> Path:
    W = int(SCREEN_W * DISPLAY_SCALE)
    H = int(SCREEN_H * DISPLAY_SCALE)
    canvas = Image.new("RGBA", (W, H), (168, 208, 128, 255))
    draw = ImageDraw.Draw(canvas)

    bx0, by0, bx1, by1 = BOARD_BBOX
    draw.rectangle([D(bx0) - 3, D(by0) - 3, D(bx1) + 3, D(by1) + 3],
                   outline=(160, 128, 96), width=2)
    dx0, dy0, dx1, dy1 = DRAW_BBOX
    draw.rectangle([D(dx0), D(dy0), D(dx1), D(dy1)],
                   outline=(160, 128, 96), width=2, fill=(232, 220, 176))
    sx0, sy0, sx1, sy1 = SLOT_BBOX
    draw.rectangle([D(sx0), D(sy0), D(sx1), D(sy1)],
                   outline=(138, 90, 48), width=3, fill=(198, 152, 96))

    # 底→上 (layer 大→小) 顺序绘制
    for t in sorted(state["board"], key=lambda h: -h["layer"]):
        img = tile_imgs[t["name"]]
        blocked = is_blocked(t, state["board"])
        if blocked:
            img = img.copy()
            overlay = Image.new("RGBA", img.size, (0, 0, 0, 110))
            img.alpha_composite(overlay)
        canvas.alpha_composite(img, (D(t["bbox"][0]), D(t["bbox"][1])))
        if annotate_layer:
            x_lbl = D(t["bbox"][0]) + 2
            y_lbl = D(t["bbox"][1]) + 2
            draw.text((x_lbl, y_lbl), str(t["layer"]),
                      fill=(220, 60, 60))

    canvas.convert("RGB").save(out_path)
    return out_path


# ---------- 入口 ----------

if __name__ == "__main__":
    tiles = load_tile_images()
    names = list(tiles.keys())

    # 目标: 3 层系统 (N=3 底), 当前只铺底 15 张. N-1, N-2 等下再说.
    layer_counts = {3: 15}

    state = gen_layered(names, layer_counts, seed=42)
    out = PROJECT_ROOT / "preview.png"
    render(state, tiles, out, annotate_layer=True)

    cur = current_layer(state["board"])
    n_block = sum(1 for t in state["board"] if is_blocked(t, state["board"]))
    n_free = len(state["board"]) - n_block
    print(f"[OK] -> {out}")
    print(f"  layer 分布: {dict((L, sum(1 for t in state['board'] if t['layer']==L)) for L in sorted({t['layer'] for t in state['board']}))}")
    print(f"  current_layer = {cur}")
    print(f"  可点 (未被遮挡): {n_free}   被遮挡: {n_block}")
