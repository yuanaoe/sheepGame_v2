"""按 sheep.py / match_tile.py 的真实逻辑跑一遍 step_050.png,
把 步1(检测) -> 步2(分类) -> 步3(bright/queue 切分) -> 步4(pick_action) 打印出来.
不做 UI 按钮探测, 不点击, 纯 demo.
"""
import os
from collections import Counter
import cv2

from match_tile import _imread_u, load_templates, find_tile_bboxes, classify_crop
from sheep import pick_action


def main(src="raw/test_004/step_050.png"):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    print("=" * 70)
    print(f"图: {src}   {W}x{H}")
    print("=" * 70)

    # ---- 步 1: 找白卡 ---- #
    boxes = find_tile_bboxes(rgb)
    print(f"\n[步1] find_tile_bboxes -> {len(boxes)} 个白卡 bbox")
    for i, (x, y, w, h, _k) in enumerate(boxes):
        print(f"  #{i:02d}  ({x:4d},{y:4d})  {w}x{h}")

    # ---- 步 2: 每个 bbox 过 classify_crop ---- #
    tpls = load_templates()
    print(f"\n[步2] classify_crop (模板 {len(tpls)} 类)")
    items = []
    for i, (x, y, w, h, _k) in enumerate(boxes):
        crop = rgb[y:y+h, x:x+w]
        scores = classify_crop(crop, tpls)
        label, conf = scores[0]
        second = scores[1]
        items.append({"x": x, "y": y, "w": w, "h": h, "label": label, "conf": conf})
        print(f"  #{i:02d}  ({x:4d},{y:4d}) {w}x{h}  "
              f"-> {label:15s} conf={conf:.3f}   "
              f"(#2: {second[0]:15s} {second[1]:.3f})")

    # ---- 步 3: 按 w/h 阈值切 bright / queue ---- #
    bright, queue = [], []
    for it in items:
        if it["w"] >= 90 and it["h"] >= 90:
            queue.append(it)
        else:
            bright.append(it)
    print(f"\n[步3] 尺寸切分: bright={len(bright)}  queue={len(queue)}  (阈值 w,h>=90)")
    print("  bright (板面 L1):")
    for t in bright:
        print(f"    {t['label']:15s} conf={t['conf']:.2f}  ({t['x']},{t['y']}) {t['w']}x{t['h']}")
    print("  queue (底部槽):")
    for t in queue:
        print(f"    {t['label']:15s} conf={t['conf']:.2f}  ({t['x']},{t['y']}) {t['w']}x{t['h']}")

    # ---- 步 4: pick_action 决策 ---- #
    state = {"bright": bright, "queue": queue, "dark": [], "status": "playing", "ui": None}
    print(f"\n[步4] pick_action (conf_thresh=0.25)")
    # 分别统计过阈值后的计数
    b_pass = [t for t in bright if t["conf"] >= 0.25]
    q_pass = [t for t in queue  if t["conf"] >= 0.25]
    print(f"  过阈值 bright={len(b_pass)}  queue={len(q_pass)}")
    qc = Counter(t["label"] for t in q_pass)
    bc = Counter(t["label"] for t in b_pass)
    print(f"  队列 label 计数: {dict(qc)}")
    print(f"  板面 label 计数 (top 5): {bc.most_common(5)}")

    choice = pick_action(state)
    if choice is None:
        print("  -> pick_action 返回 None (无可点)")
    else:
        print(f"  -> 选中: {choice['label']}  conf={choice['conf']:.3f}  "
              f"bbox=({choice['x']},{choice['y']}) {choice['w']}x{choice['h']}")

        # 解释走了 a/b/c 哪条分支
        reason = "c) 兜底: 板面最多那类"
        for lbl, cnt in qc.most_common():
            if cnt >= 2:
                if any(t["label"] == lbl for t in b_pass):
                    reason = f"a) 队列已 {cnt}x {lbl} -> 凑第 3 个消掉"
                    break
        else:
            for lbl, cnt in qc.items():
                if cnt == 1 and any(t["label"] == lbl for t in b_pass):
                    reason = f"b) 队列已 1x {lbl} -> 凑对"
                    break
        print(f"  -> 走了分支: {reason}")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
