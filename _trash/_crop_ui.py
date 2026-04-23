"""一次性抠 UI 按钮模板，存到 templates/ui/。
用法: python _crop_ui.py
"""
import os
import cv2
import numpy as np


def imread_u(p):
    return cv2.imdecode(np.fromfile(p, np.uint8), cv2.IMREAD_COLOR)


def imwrite_u(p, img):
    ok, buf = cv2.imencode(os.path.splitext(p)[1], img)
    with open(p, "wb") as f:
        f.write(buf.tobytes())


OUT_DIR = "templates/ui"
os.makedirs(OUT_DIR, exist_ok=True)

# (源图路径, 输出名, (x, y, w, h))  —— 估算坐标，后面再调
TASKS = [
    # 主界面 加入羊群 大黄按钮
    ("templates/ui/step_001.png", "btn_join.png", (240, 1310, 370, 130)),
    # 结束弹窗 再次挑战 大红按钮
    ("templates/ui/step_002.png", "btn_retry.png", (240, 1310, 370, 130)),
    # 每日一关弹窗 开始！ 红色小按钮
    ("templates/ui/step_003.png", "btn_start.png", (320, 1000, 220, 100)),
    # 复活吗弹窗 获得(1/1) 白色视频按钮
    ("templates/ui/step_148.png", "btn_revive.png", (230, 920, 370, 100)),
]

for src, name, (x, y, w, h) in TASKS:
    img = imread_u(src)
    if img is None:
        print(f"  ! 读失败: {src}")
        continue
    crop = img[y:y + h, x:x + w]
    out = os.path.join(OUT_DIR, name)
    imwrite_u(out, crop)
    print(f"[OK] {src} [{x},{y},{w}x{h}] -> {out}")
