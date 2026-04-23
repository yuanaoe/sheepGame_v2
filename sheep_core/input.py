"""鼠标输入.

mouse_click 用 MOUSEEVENTF_ABSOLUTE + MOUSEEVENTF_VIRTUALDESK 单事件把"移动到目标+
按下"合并发出, 点击坐标直接带在事件里, 不再依赖 SetCursorPos 然后再发点击 —
中途你手动挪鼠标也不会把光标拽走 (光标会跟着事件跳到目标点, 点击落位精准).

多显示器: 坐标被归一化到整个虚拟桌面 (SM_X/YVIRTUALSCREEN 起点 + CX/CYVIRTUALSCREEN 尺寸).
"""
import time

import win32api

# mouse_event flag 常量 (win32con 未必全有, 显式写出)
_MOUSEEVENTF_MOVE = 0x0001
_MOUSEEVENTF_LEFTDOWN = 0x0002
_MOUSEEVENTF_LEFTUP = 0x0004
_MOUSEEVENTF_VIRTUALDESK = 0x4000
_MOUSEEVENTF_ABSOLUTE = 0x8000

# GetSystemMetrics 索引
_SM_XVIRTUALSCREEN = 76
_SM_YVIRTUALSCREEN = 77
_SM_CXVIRTUALSCREEN = 78
_SM_CYVIRTUALSCREEN = 79


def _to_virtual_norm(x, y):
    """屏幕像素 → 归一化 0..65535 (含虚拟桌面左上角偏移)."""
    vx = win32api.GetSystemMetrics(_SM_XVIRTUALSCREEN)
    vy = win32api.GetSystemMetrics(_SM_YVIRTUALSCREEN)
    vw = win32api.GetSystemMetrics(_SM_CXVIRTUALSCREEN)
    vh = win32api.GetSystemMetrics(_SM_CYVIRTUALSCREEN)
    nx = int((x - vx) * 65535 / max(1, vw - 1))
    ny = int((y - vy) * 65535 / max(1, vh - 1))
    return nx, ny


def mouse_click(x, y):
    """在屏幕绝对坐标 (x, y) 处点左键. 移动 + 按下合并成一个事件, 不怕中途挪鼠标."""
    nx, ny = _to_virtual_norm(int(x), int(y))
    flags_common = _MOUSEEVENTF_ABSOLUTE | _MOUSEEVENTF_VIRTUALDESK | _MOUSEEVENTF_MOVE
    win32api.mouse_event(flags_common | _MOUSEEVENTF_LEFTDOWN, nx, ny, 0, 0)
    time.sleep(0.01)
    win32api.mouse_event(flags_common | _MOUSEEVENTF_LEFTUP, nx, ny, 0, 0)
