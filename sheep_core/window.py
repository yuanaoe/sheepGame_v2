"""窗口定位 + 截图. PrintWindow 优先, 失败回退 ImageGrab.

每个游戏在调用前先传入窗口标题关键字:
    hwnd, rect = get_window_rect("羊了个羊")
    img_rgb = capture(rect)
"""
import numpy as np
import win32con
import win32gui
from PIL import ImageGrab

try:
    import win32ui  # PrintWindow 需要
except ImportError:
    win32ui = None

import ctypes

_GAME_HWND = 0


def find_game_window(keyword):
    matches = []

    def cb(hwnd, _):
        if not win32gui.IsWindowVisible(hwnd):
            return
        title = win32gui.GetWindowText(hwnd)
        if keyword in title:
            matches.append(hwnd)

    win32gui.EnumWindows(cb, None)
    return matches[0] if matches else 0


def get_window_rect(keyword):
    """定位窗口并拉到前台. 返回 (hwnd, rect). 未找到/无法恢复抛 RuntimeError.

    被最小化的窗口 GetWindowRect 返回 (-32000,-32000,...), 所以先 SW_RESTORE 再
    SetForegroundWindow 拉前台.
    """
    global _GAME_HWND
    hwnd = find_game_window(keyword)
    if not hwnd:
        raise RuntimeError(f"未找到标题含「{keyword}」的窗口")
    if win32gui.IsIconic(hwnd):
        win32gui.ShowWindow(hwnd, win32con.SW_RESTORE)
    win32gui.SetForegroundWindow(hwnd)
    rect = win32gui.GetWindowRect(hwnd)
    if rect[0] <= -32000 or rect[1] <= -32000:
        raise RuntimeError(
            f"窗口「{keyword}」仍处于最小化状态 (rect={rect}), 请手动恢复后再试"
        )
    _GAME_HWND = hwnd
    return hwnd, rect


def _capture_printwindow(hwnd, w, h):
    """PrintWindow 从窗口 DC 截图, 可避开遮挡. 返回 RGB numpy 或 None."""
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
        # PW_RENDERFULLCONTENT = 0x02, 支持 UWP/DWM 合成窗口
        ok = ctypes.windll.user32.PrintWindow(hwnd, saveDC.GetSafeHdc(), 0x02)
        if not ok:
            return None
        info = bmp.GetInfo()
        bits = bmp.GetBitmapBits(True)
        arr = np.frombuffer(bits, dtype=np.uint8).reshape(
            info["bmHeight"], info["bmWidth"], 4)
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
    """返回 RGB numpy. PrintWindow 优先, 失败回退 ImageGrab.

    依赖 get_window_rect 已经把 _GAME_HWND 设过; 没设就走 ImageGrab.
    """
    w = rect[2] - rect[0]
    h = rect[3] - rect[1]
    if _GAME_HWND:
        img = _capture_printwindow(_GAME_HWND, w, h)
        if img is not None and img.shape[0] == h and img.shape[1] == w:
            return img
    return np.array(ImageGrab.grab(bbox=rect))
