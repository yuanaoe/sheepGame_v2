"""mitmproxy addon: 抓羊了个羊全部网络.

策略:
  1) 剥 If-None-Match / If-Modified-Since, 强制服务器返 200 + body
  2) 所有 *.easygame2021.com + .map + /sheep/ 流量全落盘
  3) 文件名包含 host + path + ts, 方便定位

用法:
  mitmdump -s capture_seed.py --listen-port 8888
"""
from __future__ import annotations

import json
import re
import time
from pathlib import Path

from mitmproxy import http

OUT = Path(__file__).resolve().parent / "out"
OUT.mkdir(exist_ok=True)

# 捕获 host (子串匹配)
TARGET_HOSTS = (
    "easygame2021.com",
    "cat-match",
    "sheep",
)

# URL 路径片段
TARGET_PATHS = (
    "/sheep/v1/",
    "/maps/",
    "/game/",
    "/match/",
    "/topic/",
    "/world/",
    "/zodiac/",
    "/stack_card/",
)


def _should_capture(flow: http.HTTPFlow) -> bool:
    host = flow.request.host.lower()
    path = flow.request.path
    if any(h in host for h in TARGET_HOSTS):
        return True
    if any(p in path for p in TARGET_PATHS):
        return True
    return False


def _safe_name(s: str, maxlen: int = 80) -> str:
    s = re.sub(r'[^A-Za-z0-9._-]', '_', s)
    return s[:maxlen]


class SheepCapture:
    def __init__(self):
        self.n_seen = 0
        self.n_captured = 0

    # ── strip cache headers to force 200 responses ───────────────
    def request(self, flow: http.HTTPFlow):
        if not _should_capture(flow):
            return
        removed = []
        for h in ("If-None-Match", "If-Modified-Since", "Cache-Control"):
            if h in flow.request.headers:
                removed.append(f"{h}={flow.request.headers[h][:40]}")
                del flow.request.headers[h]
        # Force no-cache
        flow.request.headers["Cache-Control"] = "no-cache"
        flow.request.headers["Pragma"] = "no-cache"
        if removed:
            print(f"[STRIP] {flow.request.host}{flow.request.path}  removed={removed}")

    def response(self, flow: http.HTTPFlow):
        if not _should_capture(flow):
            return
        self.n_seen += 1

        host = flow.request.host
        path = flow.request.path
        status = flow.response.status_code
        ctype = flow.response.headers.get("Content-Type", "")
        body = flow.response.get_content()  # auto-decode gzip/deflate
        ts = int(time.time() * 1000)

        # Save raw body
        if path.endswith(".map") or "/maps/" in path:
            md5 = path.rsplit("/", 1)[-1].replace(".map", "")
            fp = OUT / f"map_{md5}.map"
            fp.write_bytes(body)
            print(f"[MAP ] {md5}  status={status}  size={len(body)}B")
            self.n_captured += 1
            return

        # JSON-ish
        safe_path = _safe_name(path.strip("/") or "root")
        base = OUT / f"{ts}_{_safe_name(host)}_{safe_path}"
        fp = base.with_suffix(".json")

        # Always dump raw body for binary content types
        is_binary = ("octet-stream" in ctype or "protobuf" in ctype or
                     "image/" in ctype or
                     (body and not _looks_like_text(body)))
        if is_binary:
            raw_fp = base.with_suffix(".bin")
            raw_fp.write_bytes(body)

        record = {
            "ts": ts,
            "url": flow.request.pretty_url,
            "method": flow.request.method,
            "request_headers": dict(flow.request.headers),
            "request_body": _try_json(flow.request.get_content()),
            "status": status,
            "response_headers": dict(flow.response.headers),
            "response_body": _try_json(body) if not is_binary else f"<binary saved to {raw_fp.name}>",
            "response_body_hex": body.hex() if is_binary and len(body) <= 256 else None,
        }
        try:
            fp.write_text(json.dumps(record, ensure_ascii=False, indent=2), encoding="utf-8")
        except Exception as e:
            fp = fp.with_suffix(".bin")
            fp.write_bytes(body)
            print(f"[BIN ] {host}{path}  status={status}  size={len(body)}B  (json fail: {e})")
            self.n_captured += 1
            return

        self.n_captured += 1
        extra = ""
        rb = record["response_body"]
        if isinstance(rb, dict):
            data = rb.get("data") if isinstance(rb.get("data"), dict) else rb
            for key in ("map_seed_2", "map_md5", "need_seed", "match_token", "levelKey", "stage_id"):
                if key in data:
                    v = data[key]
                    if isinstance(v, list):
                        v = f"list[{len(v)}]={v[:2]}"
                    extra += f"  {key}={v}"
        print(f"[API ] {status} {host}{path[:60]}  ctype={ctype[:20]}  size={len(body)}B{extra}")


def _looks_like_text(b: bytes) -> bool:
    if not b:
        return True
    try:
        b[:256].decode("utf-8")
        return sum(1 for c in b[:256] if c < 9 or (13 < c < 32)) < 4
    except Exception:
        return False


def _try_json(b: bytes):
    if not b:
        return None
    try:
        s = b.decode("utf-8")
    except Exception:
        return f"<binary {len(b)}B hex={b[:32].hex()}>"
    try:
        return json.loads(s)
    except Exception:
        return s if len(s) < 4000 else s[:4000] + f"...<truncated {len(s)}>"


addons = [SheepCapture()]
