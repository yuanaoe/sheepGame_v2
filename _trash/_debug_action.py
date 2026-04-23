"""干跑 detect_state + pick_action，不点击。用于验证策略逻辑。

用法: python _debug_action.py raw/test_002/step_050.png
"""
import sys
import cv2
import numpy as np

from match_tile import _imread_u
from sheep import detect_state, pick_action


def main(img_path):
    bgr = _imread_u(img_path)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    state = detect_state(rgb)
    print(f"status={state['status']} bright={len(state['bright'])} "
          f"queue={len(state['queue'])}")
    print("  bright:", [(t["label"], round(t["conf"], 2))
                         for t in state["bright"]])
    print("  queue :", [(t["label"], round(t["conf"], 2))
                         for t in state["queue"]])
    action = pick_action(state)
    if action is None:
        print("→ 无动作")
    else:
        print(f"→ 点击 {action['label']} conf={action['conf']:.2f} "
              f"at ({action['x']+action['w']//2}, {action['y']+action['h']//2})")


if __name__ == "__main__":
    main(sys.argv[1])
