"""重放 test_011 关键帧 (#020-#026), 看新策略决策."""
import os
from pathlib import Path
os.chdir(Path(__file__).parent)

from sheep_detect import SheepDetector
from match_tile import _imread_u
from strategy import recommend

det = SheepDetector()
# 原始日志里 #005 拉黑了 ('草', 14, 31) 即 (~280, ~620) 区的草
# #023 拉黑了 ('胡萝卜', 15, 28) 即 (~300, ~560) 区的胡萝卜
FAIL_BUCKET = 20
BLACKLIST = {("草", 14, 31), ("胡萝卜", 15, 28)}

def _key(h):
    cx, cy = h["center"]
    return (h["name"], cx // FAIL_BUCKET, cy // FAIL_BUCKET)

for i in range(20, 27):
    p = f"raw/test_011/step_{i:03d}.png"
    img = _imread_u(p)
    r = det.detect_all(img)
    board_f = [h for h in r["board"] if _key(h) not in BLACKLIST]
    draw_f = [h for h in r["draw"] if _key(h) not in BLACKLIST]
    target, reason, status = recommend(board_f, r["slot"], draw_f, img_bgr=img)
    print(f"\n=== step_{i:03d}: board {len(r['board'])}->{len(board_f)} (黑), "
          f"draw {r['draw_count']}, slot {r['slot_count']}/7 ===")
    print(f"  slot: {r['slot_names']}")
    print(f"  status: {status}")
    if target:
        print(f"  建议: {target['name']} @ {target['center']} layer={target.get('layer')}")
    print(f"  {reason}")
