"""左上角奶瓶 (第一层第一张) 的边缘向外扫描定位 L2:
    逐边扫描, 分段 (整条 / 上半下半 / 左半右半) 统计遇到的像素类型,
    从"哪半边撞到 L2"反推 L2 的对角位置。

像素分类:
  - green  : HSV h∈[40,52] ∧ s>80 ∧ v>200   板面绿
  - l1     : HSV v>230                       亮白第一层
  - l2     : v ∈ [120, 195] ∧ s < 160        遮挡后 (V×0.7 档)
  - other

输出: 控制台表格 + _trace_bottle_vis.png
"""
import os
import numpy as np
import cv2
from PIL import Image, ImageDraw

from match_tile import _imread_u, find_tile_bboxes, _get_font

ICON = 70
SCAN_DEPTH = 12  # 向外扫 12 px, 足以穿过 L2 描边看到面色


def classify_pixel_mask(hsv):
    """只判 3 类: 绿背景 / 亮 L1 面 / 瓦片材质 (包含 L2 面 + 任何瓦片描边).
    以"是否非绿"作为"有瓦片在这"的信号。"""
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    green = (h >= 40) & (h <= 52) & (s > 80) & (v > 200)
    l1_face = (v > 215) & ~green      # 非常亮的瓦片面 = L1
    tile = ~green & ~l1_face          # L2 面 / L1 描边 / L2 描边
    out = np.full(hsv.shape[:2], "other", dtype=object)
    out[tile] = "tile"                # 统一叫 tile
    out[l1_face] = "l1"
    out[green] = "green"
    return out


MARGIN = 3  # 跳过瓦片自己的深绿描边


def scan_edges(hsv, x, y, w, h, depth=SCAN_DEPTH, margin=MARGIN):
    """返回 {edge: (depth, length) 类别数组}, length 沿边长, depth 向外深度."""
    H, W = hsv.shape[:2]
    result = {}

    # top: 跳 margin px, 再向外 depth px. 形状 (depth, w)
    y0 = max(0, y - margin - depth)
    y1 = max(0, y - margin)
    if y0 < y1:
        strip = hsv[y0:y1, x:x+w]
        result["top"] = classify_pixel_mask(strip)
    # bot: (depth, w)
    yb0 = min(H, y + h + margin)
    yb1 = min(H, y + h + margin + depth)
    if yb0 < yb1:
        strip = hsv[yb0:yb1, x:x+w]
        result["bot"] = classify_pixel_mask(strip)
    # left: 原始形状 (h, depth), 转置成 (depth, h)
    xl0 = max(0, x - margin - depth)
    xl1 = max(0, x - margin)
    if xl0 < xl1:
        strip = hsv[y:y+h, xl0:xl1]
        result["left"] = classify_pixel_mask(strip).T
    # right: 同上
    xr0 = min(W, x + w + margin)
    xr1 = min(W, x + w + margin + depth)
    if xr0 < xr1:
        strip = hsv[y:y+h, xr0:xr1]
        result["right"] = classify_pixel_mask(strip).T
    return result


def summarize_half(cat):
    """统一 (depth, length) 后切两半."""
    arr = cat
    depth, length = arr.shape
    half = length // 2
    parts = {"first_half": arr[:, :half], "second_half": arr[:, half:]}
    result = {}
    for k, a in parts.items():
        total = a.size
        counts = {}
        for name in ("green", "l1", "tile", "other"):
            counts[name] = int((a == name).sum())
        counts["total"] = total
        result[k] = counts
    return result


def main():
    src = "raw/test_004/step_050.png"
    bgr = _imread_u(src)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    H, W = rgb.shape[:2]

    bright = find_tile_bboxes(rgb)
    # 过滤异常大的
    bright = [b for b in bright if b[2] <= 85 and b[3] <= 85]
    # 阅读顺序取第一张
    bright.sort(key=lambda b: (b[1] // 20, b[0]))
    x, y, w, h, _k = bright[0]
    cx, cy = x + w // 2, y + h // 2
    print(f"upper-left L1 (bottle): bbox=({x},{y},{w}x{h})  center=({cx},{cy})")

    edges = scan_edges(hsv, x, y, w, h)

    print(f"\n各边向外 {SCAN_DEPTH}px 扫描, 分前半/后半:")
    verdict = {}
    for name in ("top", "bot", "left", "right"):
        if name not in edges:
            print(f"  {name}: (超出画面)")
            continue
        halves = summarize_half(edges[name])
        line1 = f"  {name:5s}"
        for hk in ("first_half", "second_half"):
            c = halves[hk]
            top2 = sorted(((v, k) for k, v in c.items() if k != "total"), reverse=True)[:2]
            desc = "/".join(f"{k}={v}" for (v, k) in top2)
            line1 += f"   {hk:11s} ({desc})"
        print(line1)
        verdict[name] = halves

    # 规则: 一条边的某一半如果 "非绿像素 (tile+l1)" >= 40% 且 green < 50% 算有瓦片
    # 再根据 l1 vs tile 主导判 L1-邻 还是 L2-邻
    def half_touches_tile(half_counts):
        t = half_counts["total"]
        non_green = half_counts["tile"] + half_counts["l1"]
        return non_green >= 0.40 * t and half_counts["green"] < 0.50 * t

    def half_is_l2(half_counts):
        """半边撞上瓦片, 且瓦片主体是 tile (非 l1_face), 判 L2."""
        if not half_touches_tile(half_counts):
            return False
        return half_counts["tile"] >= half_counts["l1"]

    touched = {}
    for name, halves in verdict.items():
        touched[name] = {
            "first": half_is_l2(halves["first_half"]),
            "second": half_is_l2(halves["second_half"]),
        }
    print(f"\nL2 触碰标记 (True=撞上 L2 像素):")
    for name, t in touched.items():
        print(f"  {name:5s}  first={t['first']!s:<5}  second={t['second']!s:<5}")

    # 几何推理: 被 L1 覆盖 1/4 的 L2 在 L1 的对角方向。
    #   四角方向标记:
    #     top-right    ↔ top.second (x 右半) + right.first (y 上半) 都撞 l2
    #     top-left     ↔ top.first           + left.first
    #     bot-right    ↔ bot.second          + right.second
    #     bot-left     ↔ bot.first           + left.second
    corners = {}
    corners["top-left"]  = touched.get("top", {}).get("first",  False) and touched.get("left",  {}).get("first",  False)
    corners["top-right"] = touched.get("top", {}).get("second", False) and touched.get("right", {}).get("first",  False)
    corners["bot-left"]  = touched.get("bot", {}).get("first",  False) and touched.get("left",  {}).get("second", False)
    corners["bot-right"] = touched.get("bot", {}).get("second", False) and touched.get("right", {}).get("second", False)

    print(f"\n对角 L2 判定:")
    for c, ok in corners.items():
        print(f"  {c}: {ok}")

    # 每个被判定为 True 的对角 → 推出一个 L2 70x70 框
    l2_boxes = []
    for c, ok in corners.items():
        if not ok:
            continue
        if c == "top-left":
            lx, ly = cx - ICON, cy - ICON
        elif c == "top-right":
            lx, ly = cx,        cy - ICON
        elif c == "bot-left":
            lx, ly = cx - ICON, cy
        else:  # bot-right
            lx, ly = cx,        cy
        l2_boxes.append((c, lx, ly))
        print(f"  -> 推出 L2 {c}: 左上角 ({lx},{ly}), {ICON}x{ICON}")

    # 可视化: 在原图上画 L1 绿框 + 4 边分段颜色 + 推出的 L2 红框
    pil = Image.fromarray(rgb)
    draw = ImageDraw.Draw(pil)
    font = _get_font(20)

    # L1 绿色边框
    draw.rectangle([x, y, x+w, y+h], outline=(0, 200, 0), width=3)
    draw.text((x+4, y+4), "L1", fill=(0, 150, 0), font=font)

    # 4 边的 8 半段: 命中 L2 的用红, 命中 green 的用灰 (画在边外侧 6px)
    def draw_half_strip(edge, half, ok_l2):
        color = (220, 0, 0) if ok_l2 else (120, 120, 120)
        t = 3
        if edge == "top":
            yy = y - SCAN_DEPTH - 2
            xs = x if half == "first" else x + w // 2
            xe = x + w // 2 if half == "first" else x + w
            draw.rectangle([xs, yy, xe, yy + t], fill=color)
        elif edge == "bot":
            yy = y + h + SCAN_DEPTH + 2
            xs = x if half == "first" else x + w // 2
            xe = x + w // 2 if half == "first" else x + w
            draw.rectangle([xs, yy, xe, yy + t], fill=color)
        elif edge == "left":
            xx = x - SCAN_DEPTH - 2
            ys = y if half == "first" else y + h // 2
            ye = y + h // 2 if half == "first" else y + h
            draw.rectangle([xx, ys, xx + t, ye], fill=color)
        elif edge == "right":
            xx = x + w + SCAN_DEPTH + 2
            ys = y if half == "first" else y + h // 2
            ye = y + h // 2 if half == "first" else y + h
            draw.rectangle([xx, ys, xx + t, ye], fill=color)

    for name, halves in touched.items():
        draw_half_strip(name, "first", halves["first"])
        draw_half_strip(name, "second", halves["second"])

    # 推出的 L2 框: 粗红
    for (c, lx, ly) in l2_boxes:
        draw.rectangle([lx, ly, lx+ICON, ly+ICON], outline=(220, 0, 0), width=3)
        draw.text((lx+4, ly+4), f"L2-{c}", fill=(180, 0, 0), font=font)

    # 裁一个小范围让左上角放大
    vis = np.array(pil)
    crop = vis[max(0, y-80):y+h+120, max(0, x-80):x+w+120]

    out_full = "_trace_bottle_vis.png"
    out_crop = "_trace_bottle_crop.png"
    cv2.imwrite(out_full, cv2.cvtColor(vis, cv2.COLOR_RGB2BGR))
    cv2.imwrite(out_crop, cv2.cvtColor(crop, cv2.COLOR_RGB2BGR))
    print(f"\n-> {out_full}")
    print(f"-> {out_crop}")


if __name__ == "__main__":
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    main()
