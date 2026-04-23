"""小游戏自动化通用引擎 — 窗口 / 截图 / 输入 / 会话 / 图像工具 / UI 按钮匹配.

不含任何单个游戏的识别或策略逻辑. 每个游戏在 games/<name>/ 下实现.
"""
import ctypes

# 导入即初始化 DPI 和防休眠, 保证全进程只设一次
try:
    ctypes.windll.shcore.SetProcessDpiAwareness(2)  # Per-Monitor DPI Aware
except Exception:
    try:
        ctypes.windll.user32.SetProcessDPIAware()
    except Exception:
        pass

_ES_CONTINUOUS = 0x80000000
_ES_SYSTEM_REQUIRED = 0x00000001
_ES_DISPLAY_REQUIRED = 0x00000002
ctypes.windll.kernel32.SetThreadExecutionState(
    _ES_CONTINUOUS | _ES_SYSTEM_REQUIRED | _ES_DISPLAY_REQUIRED
)
