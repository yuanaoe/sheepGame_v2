"""实机跑一局「羊了个羊」, 验证 Stage A+ 策略.

- 识别: games.sheep.detect.SheepDetector (YOLO)
- 决策: games.sheep.strategy.recommend (抽卡优先 / 凑3/2 / 新开 / 槽压惩罚 / 层深惩罚)
- 统计: games.sheep.strategy.GameStats

用法:
  启动微信「羊了个羊」小程序窗口 → 运行本脚本 → 3 秒内切到游戏 → 观看

每步落盘到 raw/test_NNN/step_NNN.png, 便于复盘.
"""
import json
import os
import re
import sys
import time
from collections import Counter

import cv2
import win32gui

import sheep_core  # 触发 DPI / 防休眠初始化
from sheep_core.window import get_window_rect, capture
from sheep_core.session import imwrite_u, setup_session, _Tee
from sheep_core.input import mouse_click
from sheep_core.ui_match import load_ui_templates, find_ui_button
from sheep_core.ocr import find_texts

from games.sheep.detect import SheepDetector
from games.sheep.strategy import recommend, GameStats, lookahead_max_slot
from games.sheep.tiles import UI_TEMPLATE_DIR
from games.sheep.ui import verify_game_open, find_button_ocr

GAME_TITLE_KEYWORD = "羊了个羊"  # 羊了个羊

AUTO_ONLY = True           # True = 纯自动, 关闭 teach_pause 人工模式 (数据采集用)
MAX_STEPS = 20000          # 单局上限 (AUTO_ONLY 长跑采集, 靠窗口关闭/NOCARD/STUCK 兜底)
STUCK_MAX = 3              # 连续 N 次无决策 → 退出
NOCARD_MAX = 4             # 连续 N 次 board 为空 → 退出 (UI/结束屏)
EXPECTED_H = 1571
EXPECTED_W_RANGE = (855, 875)
POST_CLICK_SLEEP = 0.5     # 点完等游戏吃掉输入 + 刷新状态 (消3 有短动画)
POST_UI_SLEEP = 1.2        # UI 按钮 (开始/重试/join) 点完等页面切换
AD_FIRST_SNAPSHOT_AT = 10  # 进广告后 10s: 观察截图 (不点)
AD_CHECK_DONE_AT = 18      # 进广告后 18s: OCR 查倒计时, 若播完则点关闭
AD_FINAL_CLICK_AT = 31     # 进广告后 31s: 截图 + 无条件兜底点关闭 (上限 30s +1s 缓冲)
AD_LABEL_PATTERN = re.compile(r"广告")  # 顶部有这个 label = 还在广告; 用于 is_ad_page
AD_COUNTDOWN_RE = re.compile(r"\d+\s*秒")  # "15秒后可获得奖励" 等, 有 = 还在倒计时
# "关闭" 按钮在广告横幅上是透明叠加, 遇到与广告内容颜色接近时 OCR 会漏检;
# 但按钮**位置是固定的** (右上角), 直接点这个固定比例位置就稳 (用户 2026-04-22).
# 实测样本 (raw/test_032/ad_124_02.png 等, 858x1571) 中 "关闭" 文字中心 ≈ (809, 105).
AD_CLOSE_X_FRAC = 0.944
AD_CLOSE_Y_FRAC = 0.067
NO_PROGRESS_MAX = 3        # slot 连续 N 步不变 → 拉黑当前候选
STUCK_SLEEP = 2.5          # stuck 时多等等 (可能消除动画还在走)
FAIL_BUCKET = 20           # 失败目标按 (x//20, y//20) 模糊去重 (避开 1-2px 漂移)
WARN_SLOT_MIN = 4          # slot >= 这么多就进入预警 (往后看 3 步)
LOOKAHEAD_STEPS = 3        # 预警时贪心模拟未来几步
MAX_ALLOWED_SLOT = 5       # 3 步内 slot 峰值 > 这个 → 交人工 (= 至少保 2 空槽)
TEACH_POLL_INTERVAL = 0.5  # 教学模式每 0.5s 截一次看 slot 变化


# 获得按钮格式: "获得(1/1)", "获得(0/1)" 等. X=0 = 已用尽, 不点.
ACQUIRE_BUTTON_RE = re.compile(r"^获得")
ACQUIRE_COUNT_RE = re.compile(r"(\d+)\s*/\s*(\d+)")
TOOL_NAMES = ("移出", "撤回", "洗牌")

# 游戏结束界面锚点: 游戏内绝不会出现, 专属 game-over overlay 才有.
# 样本 raw/test_038/step_202.png: "槽位已满"+"今日已挑战 13 次"+"重新挑战"+"返回羊群".
# 锚点选 "今日已挑战" / "返回羊群" (标题文字可能变 "时间到"/"卡住了" 等).
GAME_OVER_ANCHOR_RE = re.compile(r"今日已挑战|返回羊群")
RESTART_BUTTON_RE = re.compile(r"重新挑战")


def find_game_over_screen(img_rgb):
    """检测专属的游戏结束 overlay, 返回 "重新挑战" 按钮 hit (可点) 或 None.

    game-over overlay 同时有两类信号:
      1. 顶部大标题 "槽位已满" / 其他失败原因 (字面不可靠, 不依赖)
      2. "今日已挑战 N 次" 或 "返回羊群" (游戏内不会出现, 锚点)
      3. 底部 "重新挑战" 按钮 (= 主循环要点的目标)

    只要匹配到锚点 + 有 "重新挑战" 就判定 game-over; 返回 "重新挑战" hit.
    """
    hits = find_texts(img_rgb)
    if not any(GAME_OVER_ANCHOR_RE.search(h["text"]) for h in hits):
        return None
    return next((h for h in hits if RESTART_BUTTON_RE.search(h["text"])), None)


def find_acquire_dialog(img_rgb):
    """OCR 找 '获得(X/Y)' 按钮 — 道具弹窗 + 复活弹窗共用此结构.

    X>0 返回按钮 hit (可点); X=0 (已用尽) 或无按钮 → None.
    """
    hits = find_texts(img_rgb)
    for h in hits:
        if not ACQUIRE_BUTTON_RE.search(h["text"]):
            continue
        m = ACQUIRE_COUNT_RE.search(h["text"])
        if m is None:
            # OCR 可能漏了数字, 保守跳过避免误点
            continue
        if int(m.group(1)) == 0:
            continue
        return h
    return None


def find_tool_icon(img_rgb, tool_name):
    """在底部找 '移出'/'撤回'/'洗牌' 图标文字. 只认 bottom 25% 区域避免弹窗内文字干扰."""
    h_full = img_rgb.shape[0]
    bottom_y0 = int(h_full * 0.75)
    bottom = img_rgb[bottom_y0:]
    hits = find_texts(bottom)
    for h in hits:
        if h["text"] == tool_name:
            # center 坐标是裁剪后的, 加回 bottom_y0
            cx, cy = h["center"]
            return {**h, "center": (cx, cy + bottom_y0)}
    return None


def acquire_tool(hwnd, rect, raw_dir, tool_name):
    """点底部 {tool_name} 图标 → 弹窗点'获得' → 等广告. 若弹窗已用尽或无获得按钮, 跳过."""
    print(f"[TOOL] 尝试获取道具: {tool_name}")
    try:
        rect_cur = win32gui.GetWindowRect(hwnd)
        img_rgb = capture(rect_cur)
    except Exception as e:
        print(f"  [TOOL:{tool_name}] 截图失败: {e}")
        return
    tool_hit = find_tool_icon(img_rgb, tool_name)
    if tool_hit is None:
        print(f"  [TOOL:{tool_name}] 底部未找到图标, 跳过 (可能不在游戏内或图标被遮)")
        return
    tcx = rect_cur[0] + tool_hit["center"][0]
    tcy = rect_cur[1] + tool_hit["center"][1]
    print(f"  [TOOL:{tool_name}] 点工具图标 @({tcx},{tcy})")
    mouse_click(tcx, tcy)
    time.sleep(1.2)
    try:
        rect2 = win32gui.GetWindowRect(hwnd)
        img2 = capture(rect2)
    except Exception as e:
        print(f"  [TOOL:{tool_name}] 弹窗截图失败: {e}")
        return
    get_btn = find_acquire_dialog(img2)
    if get_btn is None:
        print(f"  [TOOL:{tool_name}] 弹窗无可用'获得(X/Y)' 按钮 (已用尽或 OCR 漏检), 关弹窗")
        # 点 '不, 谢谢' 关掉 (不点会挡住游戏)
        hits = find_texts(img2)
        no_btn = next((h for h in hits if re.search(r"不.{0,2}谢谢", h["text"])), None)
        if no_btn is not None:
            ncx = rect2[0] + no_btn["center"][0]
            ncy = rect2[1] + no_btn["center"][1]
            mouse_click(ncx, ncy)
            time.sleep(1.0)
        return
    gcx = rect2[0] + get_btn["center"][0]
    gcy = rect2[1] + get_btn["center"][1]
    print(f"  [TOOL:{tool_name}] 点'获得' \"{get_btn['text']}\" @({gcx},{gcy}), 进广告")
    mouse_click(gcx, gcy)
    time.sleep(2.0)
    handle_ad(hwnd, rect, raw_dir, f"acq_{tool_name}")
    time.sleep(1.0)


def is_ad_page(img_rgb):
    """顶部 ~12% 有"广告" label → 还在广告页.

    广告 banner 固定格式: "广告  XX秒后可获得奖励  (喇叭)关闭". "广告" 这个词
    游戏内不会出现, 是最稳的判据.

    **注意**: 微信小程序窗口标题栏 (最顶端) 始终显示"羊了个羊: 星球", 所以不能
    用 verify_game_open 判"回到游戏"; 用 "广告" label 的反面更靠谱.
    """
    top_h = max(60, int(img_rgb.shape[0] * 0.12))
    hits = find_texts(img_rgb[:top_h])
    return any(AD_LABEL_PATTERN.search(h["text"]) for h in hits)


def _snapshot_ad(hwnd, rect, raw_dir, tag):
    """截广告图 + 存盘 `ad_{tag}.png` + OCR 顶部 12%. 返回 (rect_ad, hits).
    失败时 hits=None.
    """
    try:
        rect_ad = win32gui.GetWindowRect(hwnd) if win32gui.IsWindow(hwnd) else rect
        ad_img = capture(rect_ad)
        ad_bgr = cv2.cvtColor(ad_img, cv2.COLOR_RGB2BGR)
        imwrite_u(os.path.join(raw_dir, f"ad_{tag}.png"), ad_bgr)
    except Exception as e:
        print(f"  [AD:{tag}] 截图失败: {e}")
        return rect, None
    top_h = max(60, int(ad_img.shape[0] * 0.12))
    hits = find_texts(ad_img[:top_h])
    return rect_ad, hits


def _ocr_ad_top(hwnd, rect):
    """只 OCR 顶部 12%, 不存盘. 返回 (rect_ad, hits); hits=None = 失败."""
    try:
        rect_ad = win32gui.GetWindowRect(hwnd) if win32gui.IsWindow(hwnd) else rect
        ad_img = capture(rect_ad)
    except Exception as e:
        print(f"  [AD] OCR 截图失败: {e}")
        return rect, None
    top_h = max(60, int(ad_img.shape[0] * 0.12))
    return rect_ad, find_texts(ad_img[:top_h])


def _click_ad_close(rect_ad, tag):
    """点右上角固定"关闭"位置 (不 OCR — 文字透明叠加漏检率高, 按钮位置固定)."""
    w = rect_ad[2] - rect_ad[0]
    h = rect_ad[3] - rect_ad[1]
    ccx = rect_ad[0] + int(w * AD_CLOSE_X_FRAC)
    ccy = rect_ad[1] + int(h * AD_CLOSE_Y_FRAC)
    print(f"  [AD:{tag}] 点固定'关闭' @({ccx},{ccy}) "
          f"(frac=({AD_CLOSE_X_FRAC:.3f},{AD_CLOSE_Y_FRAC:.3f}) of {w}x{h})")
    mouse_click(ccx, ccy)


def handle_ad(hwnd, rect, raw_dir, tag):
    """广告处理 - 3 阶段流程 (user 2026-04-22):
      T=0s:  调用方已点'获得'/道具图标/复活按钮触发广告, 假定已在广告页.
      T=10s: 观察截图 `ad_{tag}_01.png` (只截不点, 便于复盘).
      T=18s: OCR 顶部查倒计时 — 无 `\\d+秒` (= 广告播完, 显示"已获得奖励") → 点固定'关闭'; 有倒计时则跳过.
      T=31s: 保险截图 `ad_{tag}_02.png` + 无条件再点一次'关闭' (上限 30s +1s 缓冲).
      final: `is_ad_page` 反向检查是否回游戏.
    tag: 文件名前缀 (如 "092" / "acq_移出" / "rev_192").
    返回: True=回游戏, False=仍在广告页.
    """
    # T=10s: 观察截图, 不点
    print(f"  [AD] 等 {AD_FIRST_SNAPSHOT_AT}s 让广告先播 (观察截图)...")
    time.sleep(AD_FIRST_SNAPSHOT_AT)
    _snapshot_ad(hwnd, rect, raw_dir, f"{tag}_01")

    # T=18s: 条件点关闭 (倒计时结束才点)
    time.sleep(AD_CHECK_DONE_AT - AD_FIRST_SNAPSHOT_AT)
    rect_ad, hits = _ocr_ad_top(hwnd, rect)
    if hits is None:
        print(f"  [AD] T={AD_CHECK_DONE_AT}s: OCR 失败, 跳过条件点击")
    else:
        countdown_hit = next(
            (h for h in hits if AD_COUNTDOWN_RE.search(h["text"])), None)
        if countdown_hit is not None:
            print(f"  [AD] T={AD_CHECK_DONE_AT}s: 顶部仍有倒计时 "
                  f"\"{countdown_hit['text']}\", 跳过")
        else:
            top_texts = [h["text"] for h in hits]
            print(f"  [AD] T={AD_CHECK_DONE_AT}s: 顶部无倒计时 {top_texts} "
                  f"= 广告播完, 点'关闭'")
            _click_ad_close(rect_ad, f"{tag}_18")

    # T=31s: 兜底截图 + 无条件点
    time.sleep(AD_FINAL_CLICK_AT - AD_CHECK_DONE_AT)
    rect_ad, _ = _snapshot_ad(hwnd, rect, raw_dir, f"{tag}_02")
    print(f"  [AD] T={AD_FINAL_CLICK_AT}s: 兜底无条件点'关闭'")
    _click_ad_close(rect_ad, f"{tag}_31")

    # 最终检查
    time.sleep(1.5)
    try:
        final_rect = win32gui.GetWindowRect(hwnd) if win32gui.IsWindow(hwnd) else rect
        final_img = capture(final_rect)
    except Exception as e:
        print(f"  [AD] 最终检测截图失败: {e}, 交回主循环")
        return False
    if is_ad_page(final_img):
        print(f"  [AD] 点击后顶部仍有'广告'标签, 交回主循环")
        return False
    print(f"  [AD] 顶部无'广告'标签, 回到游戏")
    return True


def teach_pause(rect, hwnd, det, r_before, target, step_id, raw_dir):
    """进入人工模式后**永不**自动接管 — 全程只记录 + 给下一步建议, 让用户玩到底.

    每检测到 slot/board 变化 = 人工走了一步, 存 step_NNN.png + _teach.jsonl,
    并给出下一步"如果是我会点 X"的建议.

    退出条件 (仅 2 种):
      1. 窗口关闭 (技术必须)
      2. 检测到专属 **游戏结束 overlay** ("今日已挑战 N 次"/"返回羊群" + "重新挑战") —
         本局彻底结束, 不是用户手上状态, 交主循环点"重新挑战"开下一局.
    UI 按钮/超时/全空等模糊信号**都不退出**, 继续等人工操作.
    用户 2026-04-22: 进了人工模式就玩到底, 不接管; 但 game-over overlay 是明确信号.
    """
    cur_r = r_before
    cur_target = target

    while True:
        pre_slot = [h["name"] for h in cur_r["slot"]]
        pre_board_pos = [(h["name"], tuple(h["center"])) for h in cur_r["board"]]
        pre_c = Counter(pre_slot)
        pre_board_key = {(n, c[0] // FAIL_BUCKET, c[1] // FAIL_BUCKET)
                         for (n, c) in pre_board_pos}
        suggest = (f"{cur_target['name']}@{cur_target['center']}"
                   if cur_target else "(无)")
        print(f"  [TEACH] slot={len(pre_slot)}/7 等人工一步 (建议 {suggest}) ...")

        img_bgr = None
        r2 = None
        # 只等"状态变化" (人工动了), 没变就一直等 — 不设超时, 不看 UI 按钮
        while True:
            time.sleep(TEACH_POLL_INTERVAL)
            if not win32gui.IsWindow(hwnd):
                print(f"  [TEACH] 窗口已关闭, 退出")
                return step_id
            try:
                rect2 = win32gui.GetWindowRect(hwnd)
                img_rgb = capture(rect2)
                img_bgr = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2BGR)
            except Exception as e:
                print(f"  [TEACH] 截图失败: {e}")
                continue
            # 专属 game-over overlay = 本局结束, 交主循环点'重新挑战' 开下一局
            if find_game_over_screen(img_rgb) is not None:
                print(f"  [TEACH] 检测到游戏结束界面 (今日已挑战/返回羊群 + "
                      f"重新挑战), 退出教学, 交主循环开下一局")
                return step_id
            try:
                r2 = det.detect_all(img_bgr)
            except Exception as e:
                print(f"  [TEACH] 识别失败: {e}"); continue
            post_slot = [h["name"] for h in r2["slot"]]
            post_board_key = {(h["name"], h["center"][0] // FAIL_BUCKET,
                                h["center"][1] // FAIL_BUCKET)
                               for h in r2["board"]}
            if Counter(post_slot) != pre_c or post_board_key != pre_board_key:
                # 等消 3 / 落位动画
                time.sleep(0.4)
                try:
                    rect2 = win32gui.GetWindowRect(hwnd) if win32gui.IsWindow(hwnd) else rect
                    img_rgb = capture(rect2)
                    img_bgr = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2BGR)
                    r2 = det.detect_all(img_bgr)
                except Exception:
                    pass
                break

        # 存 step_NNN.png, 和自动模式同构
        step_id += 1
        imwrite_u(os.path.join(raw_dir, f"step_{step_id:03d}.png"), img_bgr)
        post_slot = [h["name"] for h in r2["slot"]]
        post_board_pos = [(h["name"], tuple(h["center"])) for h in r2["board"]]
        post_c = Counter(post_slot)
        slot_added = list((post_c - pre_c).elements())
        slot_removed = list((pre_c - post_c).elements())
        post_key = {(n, c[0] // FAIL_BUCKET, c[1] // FAIL_BUCKET)
                    for (n, c) in post_board_pos}
        board_disappeared = [(n, c) for (n, c) in pre_board_pos
                             if (n, c[0] // FAIL_BUCKET, c[1] // FAIL_BUCKET)
                             not in post_key]

        # 给下一步建议 (不点击)
        try:
            sug_target, sug_reason, sug_status = recommend(
                r2["board"], r2["slot"], r2["draw"], img_bgr=img_bgr)
        except Exception as e:
            sug_target, sug_reason, sug_status = None, f"(建议失败: {e})", "err"

        entry = {
            "step": step_id,
            "slot_before": pre_slot,
            "slot_after": post_slot,
            "auto_suggest_before": ({"name": cur_target["name"],
                                      "center": list(cur_target["center"])}
                                     if cur_target else None),
            "slot_added": slot_added,
            "slot_removed": slot_removed,
            "board_disappeared": [{"name": n, "center": list(c)}
                                  for (n, c) in board_disappeared],
            "next_suggest": ({"name": sug_target["name"],
                              "center": list(sug_target["center"]),
                              "reason": sug_reason,
                              "status": sug_status}
                             if sug_target else
                             {"name": None, "reason": sug_reason,
                              "status": sug_status}),
        }
        print(f"  [TEACH] #{step_id:03d} slot: {pre_slot} → {post_slot}  "
              f"+{slot_added} -{slot_removed}  板面消失 "
              f"{[(n, c) for (n, c) in board_disappeared]}")
        print(f"  [TEACH] 下一步建议: {sug_reason}")
        with open(os.path.join(raw_dir, "_teach.jsonl"), "a",
                  encoding="utf-8") as f:
            f.write(json.dumps(entry, ensure_ascii=False) + "\n")

        cur_r = r2
        cur_target = sug_target


def main():
    print("载入 YOLO...")
    det = SheepDetector()
    print(f"模型 {len(det.names)} 类, conf>={det.conf}")
    ui_tpls = load_ui_templates(UI_TEMPLATE_DIR)
    print(f"UI 模板 {len(ui_tpls)}: {list(ui_tpls.keys())}")

    print("3 秒后开始, 切到游戏窗口...")
    time.sleep(3)

    hwnd, rect = get_window_rect(GAME_TITLE_KEYWORD)
    w, h = rect[2] - rect[0], rect[3] - rect[1]
    print(f"窗口: {rect} ({w}x{h})")
    if not (EXPECTED_W_RANGE[0] <= w <= EXPECTED_W_RANGE[1]
            and abs(h - EXPECTED_H) < 20):
        print(f"[WARN] 窗口尺寸 ({w}x{h}) 偏离校准 (~862x1571), bbox 可能对不齐")

    # 启动期校验: OCR 看标题存不存在, 不在就不是"游戏已打开"状态, 直接退出
    print("OCR 校验游戏已打开...")
    img_rgb_init = capture(rect)
    title_hit = verify_game_open(img_rgb_init)
    if title_hit is None:
        raise RuntimeError(
            "未检测到游戏标题 (羊了个羊). 请确认已在微信里打开游戏再跑本脚本."
        )
    print(f"  标题命中: \"{title_hit['text']}\" conf={title_hit['score']:.2f}")

    raw_dir, _, test_name = setup_session()
    # stdout tee 到 _play.log
    log_path = os.path.join(raw_dir, "_play.log")
    log_fp = open(log_path, "w", encoding="utf-8", buffering=1)
    sys.stdout = _Tee(sys.__stdout__, log_fp)
    print(f"本局目录: {raw_dir}")
    print(f"日志: {log_path}")

    stats = GameStats()
    step_id = 0
    prev_slot = []
    stuck_cnt = 0
    nocard_cnt = 0
    no_progress_cnt = 0
    last_target = None
    blacklist = set()  # {(name, x_bucket, y_bucket)}
    # 跨局步数追踪: 策略进化模式 — 每局步数比上局少则 halt + 写 REGRESSION.json 等复盘
    games_history = []                 # [{start, end, steps}, ...] 完整局
    game_start_step_id = None          # 当前正在跑的这局的起点 (首次新游戏点击后置入)

    while step_id < MAX_STEPS:
        if not win32gui.IsWindow(hwnd):
            print("窗口关闭, 退出")
            break
        rect = win32gui.GetWindowRect(hwnd)

        t_step = time.time()
        t0 = t_step
        img_rgb = capture(rect)
        img_bgr = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2BGR)
        t1 = time.time()
        imwrite_u(os.path.join(raw_dir, f"step_{step_id:03d}.png"), img_bgr)
        t2 = time.time()

        # 先检游戏结束 overlay (槽位已满/今日已挑战 + 重新挑战) — 优先级最高,
        # 不让它被主循环当"空板面"误处理. 检测到 = 本局结束 → 点 "重新挑战" 开新局.
        go_btn = find_game_over_screen(img_rgb)
        if go_btn is not None:
            # 先结算本局步数, 判回归
            if game_start_step_id is not None:
                this_steps = step_id - game_start_step_id
                prev_steps = games_history[-1]["steps"] if games_history else None
                print(f"#{step_id:03d} [局结算] 本局步数 {this_steps} "
                      f"(起点 {game_start_step_id} → 止 {step_id}), "
                      f"上局 {prev_steps}, 历史 {[g['steps'] for g in games_history]}")
                if prev_steps is not None and this_steps < prev_steps:
                    # 回归! 写 dump + halt, 让人/Claude 复盘
                    reg_info = {
                        "games_history": games_history,
                        "this_game": {"start": game_start_step_id,
                                       "end": step_id, "steps": this_steps},
                        "prev_game_steps": prev_steps,
                        "decline": prev_steps - this_steps,
                        "raw_dir": raw_dir,
                        "test_name": test_name,
                        "hint": ("读 _play.log [start,end] 范围 + step_{start..end}.png "
                                 "看决策序列; games/sheep/strategy.py 是策略入口"),
                    }
                    reg_path = os.path.join(raw_dir, "REGRESSION.json")
                    with open(reg_path, "w", encoding="utf-8") as f:
                        json.dump(reg_info, f, ensure_ascii=False, indent=2)
                    print(f"\n!!! [REGRESSION] 本局 {this_steps} 步 < 上局 {prev_steps} 步 "
                          f"(回退 {prev_steps - this_steps}) — 停跑等复盘")
                    print(f"!!! dump: {reg_path}")
                    print(f"!!! 请让 Claude 读 {reg_path} + 相关 step_*.png / _play.log 分析, "
                          f"改完 strategy.py 再重启")
                    break
                games_history.append({"start": game_start_step_id,
                                       "end": step_id, "steps": this_steps})
            gcx = rect[0] + go_btn["center"][0]
            gcy = rect[1] + go_btn["center"][1]
            print(f"#{step_id:03d} [游戏结束] 检测到专属 overlay → "
                  f"点'重新挑战' \"{go_btn['text']}\" @({gcx},{gcy})")
            mouse_click(gcx, gcy)
            # 和 btn_retry 同语义: 新游戏开始, 等落卡稳定后备 3 个道具
            time.sleep(POST_UI_SLEEP + 2.5)
            # [SKIP_AD] 暂跳过获取 3 道具 (避免看广告)
            print(f"[TOOLS] 跳过获取道具, 直接进主循环")
            # for tn in TOOL_NAMES:
            #     acquire_tool(hwnd, rect, raw_dir, tn)
            last_target = None
            stuck_cnt = 0
            nocard_cnt = 0
            no_progress_cnt = 0
            blacklist.clear()
            game_start_step_id = step_id + 1
            step_id += 1
            continue

        # 先检 UI 按钮 (开始/重试/join/复活), 命中即点, 跳过 YOLO
        # 模板优先 (<10ms), 模板没命中时 OCR 兜底 (~1s, 按文字匹配抗面板变化)
        ui = find_ui_button(img_rgb, ui_tpls)
        if ui is None:
            # 先查'获得(X/Y)' 弹窗 (复活弹窗/道具弹窗共用结构), 比 OCR 模糊兜底靠谱
            acq_btn = find_acquire_dialog(img_rgb)
            if acq_btn is not None:
                acx = rect[0] + acq_btn["center"][0]
                acy = rect[1] + acq_btn["center"][1]
                print(f"#{step_id:03d} [获得弹窗] \"{acq_btn['text']}\" "
                      f"conf={acq_btn['score']:.2f} -> 点 @({acx},{acy}) 进广告")
                mouse_click(acx, acy)
                time.sleep(2.0)
                handle_ad(hwnd, rect, raw_dir, f"rev_{step_id:03d}")
                time.sleep(POST_UI_SLEEP)
                last_target = None
                step_id += 1
                continue
            ocr_hit = find_button_ocr(img_rgb)
            if ocr_hit is not None:
                print(f"  [OCR兜底] {ocr_hit['name']} \"{ocr_hit['text']}\" "
                      f"conf={ocr_hit['score']:.2f}")
                ui = ocr_hit
        if ui is not None:
            cx = rect[0] + ui["x"] + ui["w"] // 2
            cy = rect[1] + ui["y"] + ui["h"] // 2
            print(f"#{step_id:03d} UI {ui['name']} score={ui['score']:.2f} -> 点 {ui['w']}x{ui['h']} @ ({cx},{cy})")
            mouse_click(cx, cy)
            if ui["name"] == "btn_revive":
                handle_ad(hwnd, rect, raw_dir, f"{step_id:03d}")
                time.sleep(POST_UI_SLEEP)
            elif ui["name"] in ("btn_start", "btn_retry"):
                # 新游戏开始 — 等落卡稳定后获取 3 个道具 (看 3 次广告)
                time.sleep(POST_UI_SLEEP + 2.5)
                # [SKIP_AD] 暂跳过获取 3 道具 (避免看广告)
                print(f"[TOOLS] 跳过获取道具, 直接进主循环")
                # for tn in TOOL_NAMES:
                #     acquire_tool(hwnd, rect, raw_dir, tn)
                # 进化模式: 标记这局起点, 下次 game-over overlay 时结算
                game_start_step_id = step_id + 1
            else:
                time.sleep(POST_UI_SLEEP)
            last_target = None
            step_id += 1
            continue

        r = det.detect_all(img_bgr)
        # 黑名单过滤: 卡死保护已拉黑的目标
        def _key(h):
            cx, cy = h["center"]
            return (h["name"], cx // FAIL_BUCKET, cy // FAIL_BUCKET)
        board_filt = [h for h in r["board"] if _key(h) not in blacklist]
        draw_filt = [h for h in r["draw"] if _key(h) not in blacklist]
        # 防假胜利: 真实板面非空但全被拉黑时, recommend 会把 board_hits=[] 判成"全部消完"
        # AUTO_ONLY: 清空黑名单重试 (让策略再试一遍, 若仍无进展靠 NOCARD/STUCK 兜底)
        # 否则: 交人工
        if (r["board"] or r["draw"]) and not board_filt and not draw_filt:
            if AUTO_ONLY:
                print(f"  [!] 板 {len(r['board'])}/抽 {len(r['draw'])} 全被拉黑, "
                      f"AUTO_ONLY → 清空黑名单 (原 {len(blacklist)}) 重试")
                blacklist.clear()
                last_target = None
                no_progress_cnt = 0
                time.sleep(1.0)
                step_id += 1
                continue
            print(f"  [!] 板 {len(r['board'])}/抽 {len(r['draw'])} 全被拉黑, "
                  f"交人工 (避免假胜利)")
            step_id = teach_pause(rect, hwnd, det, r, None, step_id, raw_dir)
            last_target = None
            step_id += 1
            continue
        target, reason, status = recommend(board_filt, r["slot"], draw_filt,
                                            img_bgr=img_bgr)
        t3 = time.time()

        l1_cnt = sum(1 for h in r["board"] if h.get("layer") == "L1")
        print(f"#{step_id:03d} board={len(r['board'])} L1={l1_cnt} "
              f"draw={r['draw_count']} slot={r['slot_count']}/7  status={status}  "
              f"[cap={1000*(t1-t0):.0f} io={1000*(t2-t1):.0f} "
              f"det={1000*(t3-t2):.0f} ms]")
        if r["slot_names"] or r["draw_names"]:
            print(f"  slot:{r['slot_names']}  draw:{r['draw_names']}")
        print(f"  {reason}")

        slot_after = [h["name"] for h in r["slot"]]
        stats.on_step(target, prev_slot, slot_after, status)

        # 卡死保护: slot 连续 N 步不变, 且上步有点击 → 拉黑上个目标
        if last_target is not None and slot_after == prev_slot:
            no_progress_cnt += 1
            if no_progress_cnt >= NO_PROGRESS_MAX:
                k = (last_target["name"],
                     last_target["center"][0] // FAIL_BUCKET,
                     last_target["center"][1] // FAIL_BUCKET)
                blacklist.add(k)
                print(f"  [!] 连 {no_progress_cnt} 步 slot 无变化, 拉黑 {k} "
                      f"(黑名单 {len(blacklist)})")
                no_progress_cnt = 0
                last_target = None
                prev_slot = slot_after
                continue  # 本轮不点, 重截重判
        else:
            no_progress_cnt = 0
        prev_slot = slot_after

        # 不再把 status=="win" 当终止信号 — "全空" 会被落卡动画/过场/广告触发.
        # 真胜利有专属胜利界面 (待加 OCR/模板检测), 平时让 UI 按钮/NOCARD/STUCK 驱动.
        if not r["board"] and not r["draw"]:
            nocard_cnt += 1
            if nocard_cnt >= NOCARD_MAX:
                print(f"连续 {nocard_cnt} 次 board/draw 空 "
                      f"(落卡动画 / 胜利界面 / 卡住 / 广告未关), 退出")
                break
            print(f"  [.] board/draw 空 (第 {nocard_cnt}/{NOCARD_MAX} 次), "
                  f"等落卡/过场, 1.5s 后再看")
            time.sleep(1.5)
            step_id += 1
            continue
        nocard_cnt = 0

        if status == "stuck":
            stuck_cnt += 1
            if stuck_cnt >= STUCK_MAX:
                print(f"连续 {stuck_cnt} 次 stuck, 退出"); break
            time.sleep(STUCK_SLEEP)
            step_id += 1
            continue
        stuck_cnt = 0

        if target is None:
            time.sleep(1.2)
            step_id += 1
            continue

        # 预警模式: slot >= WARN_SLOT_MIN 时往后看 3 步, 峰值 > 5 (= 保不住 2 空槽)
        # AUTO_ONLY: 只打印预警, 继续相信策略 (采集槽压场景的失败数据)
        # 否则: 交人工
        if r["slot_count"] >= WARN_SLOT_MIN:
            peak = lookahead_max_slot(r["board"], r["slot"], r["draw"],
                                      steps=LOOKAHEAD_STEPS)
            if peak > MAX_ALLOWED_SLOT:
                if AUTO_ONLY:
                    print(f"  [WARN] slot={r['slot_count']}/7, {LOOKAHEAD_STEPS} 步贪心峰值 "
                          f"{peak} > {MAX_ALLOWED_SLOT}, AUTO_ONLY → 继续走策略")
                else:
                    print(f"  [WARN] slot={r['slot_count']}/7, {LOOKAHEAD_STEPS} 步贪心峰值 "
                          f"{peak} > {MAX_ALLOWED_SLOT}, 交人工")
                    step_id = teach_pause(rect, hwnd, det, r, target, step_id, raw_dir)
                    last_target = None
                    step_id += 1
                    continue
            else:
                print(f"  [WARN] slot={r['slot_count']}/7, 3 步贪心峰值 {peak} OK, 继续")

        cx = rect[0] + target["center"][0]
        cy = rect[1] + target["center"][1]
        print(f"  -> 点击 {target['name']} @ 窗口{target['center']}  "
              f"[step={1000*(time.time()-t_step):.0f} ms]")
        mouse_click(cx, cy)
        last_target = target
        time.sleep(POST_CLICK_SLEEP)
        step_id += 1

    print(f"\n=== {test_name} 结算 ===")
    print(f"  {stats.summary()}")
    print(f"  回放: {raw_dir}")
    try:
        log_fp.close()
    except Exception:
        pass
    sys.stdout = sys.__stdout__


if __name__ == "__main__":
    main()
