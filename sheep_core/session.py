"""Session 目录 + 日志 tee + Unicode 路径 I/O.

每次跑脚本调用 setup_session() 拿到 raw_dir/auto_dir/name.
imwrite_u 专治中文路径 (cv2.imwrite 在非 ASCII 路径会炸).
"""
import os
import cv2


def imwrite_u(path, bgr):
    """cv2.imwrite 的 Unicode 安全替代. 路径含中文必用."""
    ext = os.path.splitext(path)[1] or ".png"
    ok, buf = cv2.imencode(ext, bgr)
    if not ok:
        return False
    with open(path, "wb") as f:
        f.write(buf.tobytes())
    return True


def setup_session(base="raw", auto_base="auto"):
    """建 raw/test_NNN + auto/test_NNN, 返回 (raw_dir, auto_dir, name)."""
    os.makedirs(base, exist_ok=True)
    os.makedirs(auto_base, exist_ok=True)
    existing = [
        d for d in os.listdir(base)
        if d.startswith("test_") and os.path.isdir(os.path.join(base, d))
    ]
    next_id = max(
        [int(d[5:8]) for d in existing if d[5:8].isdigit()] + [-1]
    ) + 1
    name = f"test_{next_id:03d}"
    raw_dir = os.path.join(base, name)
    auto_dir = os.path.join(auto_base, name)
    os.makedirs(raw_dir)
    os.makedirs(auto_dir)
    return raw_dir, auto_dir, name


class _Tee:
    """把 print 同时写进多个流 (stdout + 日志文件)."""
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
