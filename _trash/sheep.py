"""
「羊了个羊」自动化主循环骨架。

职责（本版本）:
  - 定位游戏窗口（标题含「羊了个羊」）
  - 稳定截图（PrintWindow 优先，ImageGrab 回退）
  - 等画面稳定（跳一跳同款）
  - 按局建 raw/test_NNN/ 目录，stdout tee 到 _diag.log
  - 主循环调用 step()（当前为 stub，识别+点击待后续填充）

未实现（留给下一步）:
  - 瓦片识别（需先跑 YOLO 训练）
  - 点击动作（step 里根据 obs 选点）
  - 死亡/结束屏判定
  - 遥测 CSV 字段定义
"""
import ctypes
import datetime
import io
import os
import sys
import time

import cv2
import numpy as np
import win32api
import win32con
import win32gui
from PIL import ImageGrab

try:
    import win32ui  # PrintWindow 需要
except ImportError:
    win32ui = None


# ── 配置 ──────────────────────────────────────────────────────────────────────
GAME_TITLE_KEYWORD = "\u7f8a\u4e86\u4e2a\u7f8a"  # 羊了个羊
DEBUG = True


# ── DPI / 防休眠 ──────────────────────────────────────────────────────────────
try:
    ctypes.windll.shcore.SetProcessDpiAwareness(2)  # Per-Monitor DPI Aware
except Exception:
    try:
        ctypes.windll.user32.SetProcessDPIAware()
    except Exception:
        pass

ES_CONTINUOUS = 0x80000000
ES_SYSTEM_REQUIRED = 0x00000001
ES_DISPLAY_REQUIRED = 0x00000002
ctypes.windll.kernel32.SetThreadExecutionState(
    ES_CONTINUOUS | ES_SYSTEM_REQUIRED | ES_DISPLAY_REQUIRED
)


# ── 窗口定位 ──────────────────────────────────────────────────────────────────
_GAME_HWND = None


def find_game_window(keyword=GAME_TITLE_KEYWORD):
    matches = []

    def cb(hwnd, _):
        if not win32gui.IsWindowVisible(hwnd):
            return
        title = win32gui.GetWindowText(hwnd)
        if keyword in title:
            matches.append(hwnd)

    win32gui.EnumWindows(cb, None)
    return matches[0] if matches else 0


def get_window_rect():
    global _GAME_HWND
    hwnd = find_game_window()
    if not hwnd:
        raise RuntimeError(f"未找到标题含「{GAME_TITLE_KEYWORD}」的窗口")
    win32gui.SetForegroundWindow(hwnd)
    _GAME_HWND = hwnd
    return hwnd, win32gui.GetWindowRect(hwnd)


# ── 截图 ──────────────────────────────────────────────────────────────────────
def _capture_printwindow(hwnd, w, h):
    """通过 PrintWindow 从窗口 DC 截图，可避开遮挡。返回 RGB numpy 或 None。"""
    if win32ui is None:
        return None
    hwndDC = mfcDC = saveDC = bmp = None
    try:
        hwndDC = win32gui.GetWindowDC(hwnd)
        mfcDC = win32ui.CreateDCFromHandle(hwndDC)
        saveDC = mfcDC.CreateCompatibleDC()
        bmp = win32ui.CreateBitmap()
        bmp.CreateCompatibleBitmap(mfcDC, w, h)
        saveDC.SelectObject(bmp)
        # PW_RENDERFULLCONTENT = 0x02，支持 UWP/DWM 合成窗口
        ok = ctypes.windll.user32.PrintWindow(hwnd, saveDC.GetSafeHdc(), 0x02)
        if not ok:
            return None
        info = bmp.GetInfo()
        bits = bmp.GetBitmapBits(True)
        arr = np.frombuffer(bits, dtype=np.uint8).reshape(info["bmHeight"], info["bmWidth"], 4)
        return np.ascontiguousarray(arr[:, :, 2::-1])  # BGRA → RGB
    except Exception:
        return None
    finally:
        try:
            if bmp is not None:
                win32gui.DeleteObject(bmp.GetHandle())
            if saveDC is not None:
                saveDC.DeleteDC()
            if mfcDC is not None:
                mfcDC.DeleteDC()
            if hwndDC is not None:
                win32gui.ReleaseDC(hwnd, hwndDC)
        except Exception:
            pass


def capture(rect):
    """返回 RGB numpy。PrintWindow 优先，失败回退 ImageGrab。"""
    w = rect[2] - rect[0]
    h = rect[3] - rect[1]
    hwnd = _GAME_HWND or find_game_window()
    if hwnd:
        img = _capture_printwindow(hwnd, w, h)
        if img is not None and img.shape[0] == h and img.shape[1] == w:
            return img
    return np.array(ImageGrab.grab(bbox=rect))


def wait_for_stable(rect, min_wait=0.4, max_wait=3.0, interval=0.12, threshold=3.0,
                    stable_count_required=3):
    """等画面稳定。连续 N 帧像素差 < threshold 即返回。"""
    time.sleep(min_wait)
    prev = capture(rect)
    elapsed = min_wait
    stable_run = 0
    while elapsed < max_wait:
        time.sleep(interval)
        elapsed += interval
        curr = capture(rect)
        diff = np.mean(np.abs(curr.astype(float) - prev.astype(float)))
        if diff < threshold:
            stable_run += 1
            if stable_run >= stable_count_required:
                return curr
        else:
            stable_run = 0
        prev = curr
    return capture(rect)


# ── Unicode 路径 I/O ──────────────────────────────────────────────────────────
def imwrite_u(path, bgr):
    """cv2.imwrite 对中文路径有兼容问题，用 imencode 绕开。"""
    ok, buf = cv2.imencode(os.path.splitext(path)[1] or ".png", bgr)
    if not ok:
        return False
    with open(path, "wb") as f:
        f.write(buf.tobytes())
    return True


# ── 鼠标点击 ──────────────────────────────────────────────────────────────────
def mouse_click(x, y):
    ctypes.windll.user32.SetCursorPos(int(x), int(y))
    win32api.mouse_event(win32con.MOUSEEVENTF_LEFTDOWN, 0, 0, 0, 0)
    time.sleep(0.01)
    win32api.mouse_event(win32con.MOUSEEVENTF_LEFTUP, 0, 0, 0, 0)


# ── Session 目录 + 诊断日志 ───────────────────────────────────────────────────
def setup_session(base="raw", auto_base="auto"):
    """建 test_NNN/ 子目录。返回 (raw_dir, auto_dir, test_name)。"""
    os.makedirs(base, exist_ok=True)
    os.makedirs(auto_base, exist_ok=True)
    existing = [d for d in os.listdir(base)
                if d.startswith("test_") and os.path.isdir(os.path.join(base, d))]
    next_id = max([int(d[5:8]) for d in existing if d[5:8].isdigit()] + [-1]) + 1
    name = f"test_{next_id:03d}"
    raw_dir = os.path.join(base, name)
    auto_dir = os.path.join(auto_base, name)
    os.makedirs(raw_dir)
    os.makedirs(auto_dir)
    return raw_dir, auto_dir, name


class _Tee:
    def __init__(self, *streams):
        self.streams = streams

    def write(self, s):
        for st in self.streams:
            try:
                st.write(s)
            except Exception:
                pass

    def flush(self):
        for st in self.streams:
            try:
                st.flush()
            except Exception:
                pass


# ── 识别 / 动作 ───────────────────────────────────────────────────────────────
_TEMPLATES = None
_UI_TEMPLATES = None


def _get_templates():
    global _TEMPLATES
    if _TEMPLATES is None:
        from match_tile import load_templates
        _TEMPLATES = load_templates()
        print(f"模板已加载 ({len(_TEMPLATES)}): {list(_TEMPLATES.keys())}")
    return _TEMPLATES


def _get_ui_templates():
    global _UI_TEMPLATES
    if _UI_TEMPLATES is None:
        from match_tile import load_ui_templates
        _UI_TEMPLATES = load_ui_templates()
        print(f"UI 按钮模板 ({len(_UI_TEMPLATES)}): {list(_UI_TEMPLATES.keys())}")
    return _UI_TEMPLATES


def detect_state(img):
    """模板匹配版。返回 {bright, queue, dark, status, ui}
    tile: {x, y, w, h, label, conf}
    status:
      - "ui"      有主界面/弹窗按钮 —— state['ui'] 带 {name, x, y, w, h, score}
      - "ending"  队列满 7（准备接复活或结束弹窗）
      - "playing" 正常推进
      - "idle"    啥都没检测到
    队列 / bright 按 bbox 尺寸分：队列瓦片 ~100x100 > 板面 ~70x70。
    """
    from match_tile import find_tile_bboxes, classify_crop, find_ui_button

    # 优先 UI 按钮：命中即短路，不做瓦片识别
    ui_tpls = _get_ui_templates()
    ui = find_ui_button(img, ui_tpls)
    if ui is not None:
        return {"bright": [], "queue": [], "dark": [],
                "status": "ui", "ui": ui}

    tpls = _get_templates()
    boxes = find_tile_bboxes(img)
    bright, queue = [], []
    for (x, y, w, h, kind) in boxes:
        crop = img[y:y + h, x:x + w]
        label, conf = classify_crop(crop, tpls)[0]
        item = {"x": x, "y": y, "w": w, "h": h, "label": label, "conf": conf}
        if w >= 90 and h >= 90:
            queue.append(item)
        else:
            bright.append(item)
    status = "ending" if len(queue) >= 7 else "playing"
    if not bright and not queue:
        status = "idle"
    return {"bright": bright, "queue": queue, "dark": [],
            "status": status, "ui": None}


def pick_action(state, classifier=None, conf_thresh=0.25):
    """三消策略：
      a) 队列已有 2 个某类 → 必点此类（第 3 个清 3）
      b) 队列已有 1 个某类 → 点此类（凑对）
      c) 兜底：板面重复最多的类
    忽略置信度 < conf_thresh 的瓦片（防误点）。
    返回所选 tile dict（{x,y,w,h,label,conf}）或 None。
    """
    from collections import Counter
    bright = [t for t in state.get("bright", []) if t["conf"] >= conf_thresh]
    queue = [t for t in state.get("queue", []) if t["conf"] >= conf_thresh]
    if not bright:
        return None

    q_counts = Counter(t["label"] for t in queue)

    # a) 队列已有 2 个同类
    for label, cnt in q_counts.most_common():
        if cnt >= 2:
            cand = [t for t in bright if t["label"] == label]
            if cand:
                cand.sort(key=lambda t: -t["conf"])
                return cand[0]

    # b) 队列有 1 个同类
    for label, cnt in q_counts.items():
        if cnt == 1:
            cand = [t for t in bright if t["label"] == label]
            if cand:
                cand.sort(key=lambda t: -t["conf"])
                return cand[0]

    # c) 板面重复最多的类
    b_counts = Counter(t["label"] for t in bright)
    best_label = b_counts.most_common(1)[0][0]
    cand = [t for t in bright if t["label"] == best_label]
    cand.sort(key=lambda t: -t["conf"])
    return cand[0]


# ── 主循环 ────────────────────────────────────────────────────────────────────
def main():
    # Tee stdout → 终端 + 内存缓冲（后面落盘到 _diag.log）
    diag_buf = io.StringIO()
    real_stdout = sys.stdout
    sys.stdout = _Tee(real_stdout, diag_buf)

    # 分类器 graceful 加载
    classifier = None
    _cls_w = os.path.join(os.path.dirname(os.path.abspath(__file__)),
                          "runs", "cls", "weights", "best.pt")
    if os.path.exists(_cls_w):
        try:
            from classify import load_classifier
            classifier = load_classifier(_cls_w)
            print(f"已加载分类器: {_cls_w}")
        except Exception as e:
            print(f"分类器加载失败，继续无分类模式: {e}")
    else:
        print(f"无分类器权重 ({_cls_w})，不启用分类")

    print("3 秒后开始，请切换到游戏窗口...")
    time.sleep(3)

    hwnd, rect = get_window_rect()
    w = rect[2] - rect[0]
    h = rect[3] - rect[1]
    print(f"游戏窗口: {rect} ({w}x{h})")

    # 首帧探测
    test_img = capture(rect)
    print(f"截图尺寸: {test_img.shape[1]}x{test_img.shape[0]}")
    imwrite_u("debug_init.png", cv2.cvtColor(test_img, cv2.COLOR_RGB2BGR))
    print("已保存 debug_init.png —— 请检查是否为游戏画面")

    # 建本局目录 + 诊断日志落盘
    raw_dir, auto_dir, test_name = setup_session()
    diag_log = open(os.path.join(raw_dir, "_diag.log"), "w", encoding="utf-8")
    diag_log.write(diag_buf.getvalue())
    diag_log.flush()
    sys.stdout = _Tee(real_stdout, diag_log)
    print(f"本局目录: raw={raw_dir}  auto={auto_dir}")

    step_id = 0
    while True:
        if not win32gui.IsWindow(hwnd):
            print("游戏窗口已关闭，退出。")
            return
        rect = win32gui.GetWindowRect(hwnd)

        img = wait_for_stable(rect) if step_id > 0 else capture(rect)

        # 每 step 存 raw
        step_tag = f"step_{step_id:03d}"
        imwrite_u(os.path.join(raw_dir, f"{step_tag}.png"),
                  cv2.cvtColor(img, cv2.COLOR_RGB2BGR))

        state = detect_state(img)
        if DEBUG:
            if state["status"] == "ui":
                u = state["ui"]
                print(f"#{step_id:03d} UI {u['name']} score={u['score']:.2f}")
            else:
                print(f"#{step_id:03d} bright={len(state['bright'])} "
                      f"queue={len(state['queue'])} dark={len(state['dark'])} "
                      f"status={state['status']}")

        # UI 按钮 —— 直接点中心，revive 点完等广告
        if state["status"] == "ui":
            u = state["ui"]
            cx = rect[0] + u["x"] + u["w"] // 2
            cy = rect[1] + u["y"] + u["h"] // 2
            mouse_click(cx, cy)
            if u["name"] == "btn_revive":
                print("  获得按钮已点，等 40 秒看广告...")
                time.sleep(40)
            else:
                time.sleep(1.2)
            step_id += 1
            continue

        if state["status"] == "ending":
            print("队列已满，结束本局。")
            return

        action = pick_action(state, classifier)
        if action is None:
            print("  无可点瓦片，等 2 秒...")
            time.sleep(2)
            step_id += 1
            continue

        # image-local bbox → 屏幕坐标
        cx = rect[0] + action["x"] + action["w"] // 2
        cy = rect[1] + action["y"] + action["h"] // 2
        print(f"  点击 {action['label']} (conf {action['conf']:.2f}) "
              f"@ 窗口({action['x']+action['w']//2},{action['y']+action['h']//2})")
        mouse_click(cx, cy)
        step_id += 1


if __name__ == "__main__":
    main()
