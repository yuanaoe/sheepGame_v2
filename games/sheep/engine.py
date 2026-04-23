"""羊了个羊 状态机 (离线模拟).

输入: 一个 state = {"board": [...], "draw": [...], "slot": [...]}
     每个 hit 是 {"name": str, "bbox": (x0,y0,x1,y1), "center": (cx,cy), ...}
     (与 detect.SheepDetector.detect_all 的输出结构完全一致)

核心接口:
    new_state, event = apply_click(state, target)

规则 (与 strategy.lookahead_max_slot 保持一致):
  1. target 按身份从 board / draw 中移除 (先 board 后 draw, 任一命中即退出).
  2. 若 slot 已有 ≥2 张同 name → 从 slot 移除最早的 2 张 (加上 target 本身
     构成 3 张后整组消除), event.type = "triple".
  3. 否则把 target 追加到 slot 末尾 (center-x 排序由调用方决定), event.type = "slot_add".
  4. slot 容量 7. 若 apply 之后 slot_count == 7 且没有 triple 事件, event.slot_full=True.

**不建模**:
- Draw 抽卡区的补位机制 (真实游戏规则未知, 仅能从重放观察; 引擎保持 draw 原样).
- Board 消卡后堆叠层级变化 (L1/L2/L3 由 strategy.annotate_layers 在板面快照里重算,
  引擎不碰 bbox/center, 所以下一步 recommend(new_state.board, ...) 会自然重标层).
- 地图结构 (同 row 相邻/消遮挡) — 同上, 由 board hit 列表 + 坐标隐含.

引擎只做最小规则变换. 让 strategy.recommend 对新 state 再跑一次, 就得到下一步建议;
多步 lookahead 只需反复 engine.apply_click + strategy.recommend.
"""
from __future__ import annotations

import copy
from collections import Counter
from dataclasses import dataclass, field
from typing import Optional

SLOT_CAPACITY = 7


@dataclass
class ClickEvent:
    type: str                       # "slot_add" | "triple" | "noop"
    source: str                     # "board" | "draw" | "slot(absent)"
    target_name: Optional[str] = None
    slot_before: int = 0
    slot_after: int = 0
    removed_from_slot: int = 0      # triple 时 = 2
    slot_full: bool = False
    game_over: bool = False         # slot_full 且 board+draw 里没有同 name (凑不齐了)
    note: str = ""


def _same_hit(a: dict, b: dict) -> bool:
    """优先身份比较 (list 里找到 target 对象), 否则 fallback 到 bbox+name."""
    if a is b:
        return True
    if a.get("name") != b.get("name"):
        return False
    return a.get("bbox") == b.get("bbox")


def _remove_target(lst: list, target: dict) -> bool:
    for i, h in enumerate(lst):
        if _same_hit(h, target):
            del lst[i]
            return True
    return False


def apply_click(state: dict, target: dict, *, copy_state: bool = True) -> tuple[dict, ClickEvent]:
    """把 target 从 board/draw 移出, 加进 slot, 必要时触发消3.

    copy_state=True: 深拷贝 state, 不改入参. False: 原地改 (lookahead 场景更快).
    """
    if copy_state:
        state = {
            "board": [dict(h) for h in state.get("board", [])],
            "draw":  [dict(h) for h in state.get("draw",  [])],
            "slot":  [dict(h) for h in state.get("slot",  [])],
        }
    board = state["board"]
    draw  = state["draw"]
    slot  = state["slot"]
    slot_before = len(slot)
    name = target.get("name")

    # 1. 从源移除
    src = None
    if _remove_target(board, target):
        src = "board"
    elif _remove_target(draw, target):
        src = "draw"
    else:
        ev = ClickEvent(type="noop", source="slot(absent)", target_name=name,
                        slot_before=slot_before, slot_after=slot_before,
                        note="target 不在 board/draw, 忽略点击")
        return state, ev

    # 2. 消3 / 入槽
    slot_counter = Counter(h["name"] for h in slot)
    triple = slot_counter.get(name, 0) >= 2
    if triple:
        rm = 0
        kept = []
        for h in slot:
            if h["name"] == name and rm < 2:
                rm += 1
                continue
            kept.append(h)
        state["slot"] = kept
        ev_type, removed = "triple", 2
    else:
        slot.append(target if not copy_state else dict(target))
        ev_type, removed = "slot_add", 0

    slot_after = len(state["slot"])

    # 3. 槽满 / 游戏结束判定
    slot_full = slot_after >= SLOT_CAPACITY
    game_over = False
    if slot_full:
        # 槽满且没有任何凑三可能 → 失败
        sc = Counter(h["name"] for h in state["slot"])
        can_triple = any(
            sc[h["name"]] >= 2
            for h in state["board"] + state["draw"]
        )
        game_over = not can_triple

    return state, ClickEvent(
        type=ev_type, source=src, target_name=name,
        slot_before=slot_before, slot_after=slot_after,
        removed_from_slot=removed,
        slot_full=slot_full, game_over=game_over,
    )


def state_signature(state: dict) -> dict:
    """抽出可比较的概要 (忽略 bbox 顺序等噪声). 给 replay 做期望对比用."""
    return {
        "board_counter": dict(Counter(h["name"] for h in state.get("board", []))),
        "draw_counter":  dict(Counter(h["name"] for h in state.get("draw",  []))),
        "slot_names":    [h["name"] for h in state.get("slot",  [])],
        "board_n": len(state.get("board", [])),
        "draw_n":  len(state.get("draw",  [])),
        "slot_n":  len(state.get("slot",  [])),
    }


def diff_signature(pred: dict, actual: dict) -> dict:
    """返回字段级 diff, 空 dict = 完全一致."""
    d = {}
    for k in ("board_n", "draw_n", "slot_n"):
        if pred[k] != actual[k]:
            d[k] = (pred[k], actual[k])
    for k in ("board_counter", "draw_counter"):
        if pred[k] != actual[k]:
            # 只报差异 name (避免整个 dict 噪声)
            pk, ak = pred[k], actual[k]
            names = set(pk) | set(ak)
            delta = {n: (pk.get(n, 0), ak.get(n, 0))
                     for n in names if pk.get(n, 0) != ak.get(n, 0)}
            d[k] = delta
    if pred["slot_names"] != actual["slot_names"]:
        d["slot_names"] = (pred["slot_names"], actual["slot_names"])
    return d
