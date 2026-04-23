"""Diagnostic: dump every black connected component in _dbg_green.png with:
  - bbox, area, fill_ratio (area / bbox_area)
  - distance to nearest L1 center
  - whether centroid lies inside some L1 bbox

Intent: see if L2+ filled silhouettes are separable from L1 outline rings
  (fill_ratio) and from the tile-grid web (merged huge components).
"""
import os
import sys
import numpy as np
import cv2

from match_tile import _imread_u, find_tile_bboxes


def main(src="raw/test_004/step_050.png", dbg="_dbg_green.png"):
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    bright = [b for b in bright if b[2] <= 85 and b[3] <= 85]
    l1_centers = [(x + w // 2, y + h // 2) for (x, y, w, h, _k) in bright]
    print(f"image {W}x{H}  L1 count = {len(bright)}")

    bw = cv2.imread(dbg, cv2.IMREAD_GRAYSCALE)
    # UI mask as before
    m = bw.copy()
    m[:int(H * 0.18), :] = 255
    m[int(H * 0.72):, :] = 255
    m[:, :int(W * 0.05)] = 255
    m[:, int(W * 0.95):] = 255
    black_mask = (m < 128).astype(np.uint8)

    n_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(black_mask, connectivity=8)
    print(f"total black components (post UI mask): {n_labels - 1}")

    rows = []
    for lbl in range(1, n_labels):
        x, y, w, h, area = stats[lbl]
        cx, cy = centroids[lbl]
        fr = area / max(1, w * h)
        dists = [abs(cx - lx) + abs(cy - ly) for (lx, ly) in l1_centers]
        near_d = min(dists) if dists else 9999
        near_i = int(np.argmin(dists)) if dists else -1
        inside_any = False
        for (bx, by, bw2, bh2, _k) in bright:
            if bx <= cx <= bx + bw2 and by <= cy <= by + bh2:
                inside_any = True
                break
        rows.append((lbl, int(cx), int(cy), int(area), (int(x), int(y), int(w), int(h)),
                     round(fr, 3), int(near_d), near_i, inside_any))

    # Split into 3 buckets by size
    print("\n=== BIG components (area >= 3500) — likely UI blobs or merged tile web ===")
    for r in sorted(rows, key=lambda r: -r[3]):
        if r[3] >= 3500:
            print(f"  L{r[0]:3d}  c=({r[1]:3d},{r[2]:4d})  area={r[3]:6d}  bbox={r[4]}  fill={r[5]}  near_L1 #{r[7]} d={r[6]}  inside_L1={r[8]}")

    print("\n=== MED components (250 <= area < 3500) — L1 outline or L2 silhouette ===")
    for r in sorted(rows, key=lambda r: (r[2], r[1])):
        if 250 <= r[3] < 3500:
            print(f"  L{r[0]:3d}  c=({r[1]:3d},{r[2]:4d})  area={r[3]:5d}  bbox={r[4]}  fill={r[5]}  near_L1 #{r[7]} d={r[6]}  inside_L1={r[8]}")

    print("\n=== SMALL components (area < 250) — noise/specks ===")
    small_cnt = sum(1 for r in rows if r[3] < 250)
    print(f"  count = {small_cnt}")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    src = sys.argv[1] if len(sys.argv) > 1 else "raw/test_004/step_050.png"
    main(src)
