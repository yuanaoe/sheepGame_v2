"""羊了个羊 引擎保真重放验证.

读一个真实 raw/test_NNN/ (step_*.png + _play.log), 对每步做:
  detect(step_N.png) -> 找 log 里 "-> 点击 NAME @ (cx,cy)" 对应的 target hit
  engine.apply_click(real_state_N, target) -> pred_state_{N+1}
  detect(step_{N+1}.png) -> real_state_{N+1}
  diff(pred, real): 不一致就打印 + 统计.

用法:
    python replay_check.py raw/test_039
    python replay_check.py raw/test_039 --start 5 --end 40

输出:
  每步一行: "#NNN ok" 或 "#NNN DIFF {...}".
  末尾: 总步数 / 一致步数 / 首次差异步.

保真能通过, 才有资格上 MCTS / solver.
"""
from __future__ import annotations

import argparse
import os
import re
import sys
from pathlib import Path

import numpy as np

PROJECT_ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(PROJECT_ROOT))

from sheep_core.image_utils import imread_u
from games.sheep.detect import SheepDetector
from games.sheep.engine import apply_click, diff_signature, state_signature


# "  -> 点击 <name> @ 窗口(cx,cy)" 行; 捕 name + cx + cy
CLICK_RE = re.compile(r"->\s*点击\s+(\S+)\s*@\s*窗口\((\d+),\s*(\d+)\)")
# "#NNN" 行: 用来锚定每步开始
STEP_RE = re.compile(r"^#(\d{3,4})\b")


def parse_log(log_path: Path) -> dict[int, dict]:
    """返回 {step_id: {"name": ..., "center": (cx,cy)}} (仅有 '点击' 行的步)."""
    clicks = {}
    current_step = None
    with open(log_path, "r", encoding="utf-8", errors="replace") as fp:
        for line in fp:
            m = STEP_RE.match(line)
            if m:
                current_step = int(m.group(1))
                continue
            m = CLICK_RE.search(line)
            if m and current_step is not None:
                clicks[current_step] = {
                    "name": m.group(1),
                    "center": (int(m.group(2)), int(m.group(3))),
                }
                current_step = None   # 下一条需要新的 # 行
    return clicks


def find_target_in_state(state: dict, name: str, center: tuple[int, int],
                         tol: int = 15) -> dict | None:
    cx, cy = center
    best = None
    best_d = 1e9
    for src in ("board", "draw"):
        for h in state[src]:
            if h["name"] != name:
                continue
            hx, hy = h["center"]
            d = abs(hx - cx) + abs(hy - cy)
            if d < best_d:
                best_d, best = d, (h, src)
    if best is None or best_d > tol * 2:
        return None
    return best[0]


def replay(raw_dir: Path, start: int, end: int | None, verbose: bool) -> int:
    log_path = raw_dir / "_play.log"
    if not log_path.exists():
        print(f"[ERROR] 找不到 {log_path}")
        return 2
    clicks = parse_log(log_path)
    if not clicks:
        print(f"[ERROR] _play.log 里没有任何 '-> 点击' 行")
        return 2

    det = SheepDetector()
    steps_sorted = sorted(clicks.keys())
    if end is None:
        end = steps_sorted[-1]
    steps_to_check = [s for s in steps_sorted if start <= s <= end]

    print(f"=== replay {raw_dir.name}, {len(steps_to_check)} 步 "
          f"(step {steps_to_check[0]}..{steps_to_check[-1]}) ===")

    total = 0
    ok = 0
    first_diff = None
    for s in steps_to_check:
        p_cur = raw_dir / f"step_{s:03d}.png"
        p_nxt = raw_dir / f"step_{s+1:03d}.png"
        if not p_cur.exists() or not p_nxt.exists():
            if verbose:
                print(f"#{s:03d} skip (缺 png)")
            continue

        img_cur = imread_u(str(p_cur))
        img_nxt = imread_u(str(p_nxt))
        if img_cur is None or img_nxt is None:
            if verbose:
                print(f"#{s:03d} skip (读图失败)")
            continue

        state_cur = det.detect_all(img_cur)
        state_nxt = det.detect_all(img_nxt)

        click = clicks[s]
        target = find_target_in_state(state_cur, click["name"], click["center"])
        if target is None:
            if verbose:
                print(f"#{s:03d} skip (log 点击 {click['name']}@{click['center']}, "
                      f"但 step_{s:03d} 里没检到对应 hit — 检测器漂移?)")
            continue

        pred_state, ev = apply_click(state_cur, target, copy_state=True)

        pred_sig = state_signature(pred_state)
        real_sig = state_signature(state_nxt)
        d = diff_signature(pred_sig, real_sig)

        total += 1
        if not d:
            ok += 1
            if verbose:
                print(f"#{s:03d} ok (click={click['name']} ev={ev.type} "
                      f"slot {ev.slot_before}->{ev.slot_after})")
        else:
            if first_diff is None:
                first_diff = s
            print(f"#{s:03d} DIFF click={click['name']} ev={ev.type}")
            for k, v in d.items():
                print(f"   {k}: {v}")

    print(f"\n=== summary: {ok}/{total} 一致"
          f"{' (完美)' if ok == total and total > 0 else ''} "
          f"first_diff={first_diff}")
    return 0 if ok == total else 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("raw_dir", help="raw/test_NNN 目录")
    ap.add_argument("--start", type=int, default=0)
    ap.add_argument("--end", type=int, default=None)
    ap.add_argument("-v", "--verbose", action="store_true")
    args = ap.parse_args()
    raw = Path(args.raw_dir)
    if not raw.is_absolute():
        raw = (PROJECT_ROOT / raw).resolve()
    sys.exit(replay(raw, args.start, args.end, args.verbose))


if __name__ == "__main__":
    main()
