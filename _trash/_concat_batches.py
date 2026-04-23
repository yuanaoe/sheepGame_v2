"""把 _l2s_batch*_step_050_crop.png 纵向拼接, 每段上方加 batch 标题, 输出一个文件。"""
import glob
import os
import re
import cv2
import numpy as np
from PIL import Image, ImageDraw

from match_tile import _get_font

HEADER_H = 40
PAD = 6


def main():
    files = sorted(
        glob.glob("_l2s_batch*_step_050_crop.png"),
        key=lambda p: int(re.search(r"batch(\d+)", p).group(1)),
    )
    if not files:
        print("no batch crops found")
        return

    imgs = []
    max_w = 0
    for f in files:
        im = cv2.imread(f)
        if im is None:
            continue
        imgs.append((f, im))
        max_w = max(max_w, im.shape[1])

    font = _get_font(26)
    parts = []
    for f, im in imgs:
        h, w = im.shape[:2]
        if w < max_w:
            pad = np.full((h, max_w - w, 3), 255, dtype=np.uint8)
            im = np.concatenate([im, pad], axis=1)

        header = np.full((HEADER_H, max_w, 3), (235, 235, 235), dtype=np.uint8)
        pil = Image.fromarray(cv2.cvtColor(header, cv2.COLOR_BGR2RGB))
        draw = ImageDraw.Draw(pil)
        bid = re.search(r"batch(\d+)", f).group(1)
        label = f"batch {bid}  ({os.path.basename(f)})"
        draw.text((10, 5), label, fill=(30, 30, 30), font=font)
        header = cv2.cvtColor(np.array(pil), cv2.COLOR_RGB2BGR)
        parts.append(header)
        parts.append(im)
        parts.append(np.full((PAD, max_w, 3), 180, dtype=np.uint8))

    big = np.concatenate(parts, axis=0)
    out = "_l2s_all_batches.png"
    cv2.imwrite(out, big)
    print(f"-> {out}   size={big.shape[1]}x{big.shape[0]}")


if __name__ == "__main__":
    import sys
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
