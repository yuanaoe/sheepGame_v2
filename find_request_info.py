"""从 WeChatAppEx 内存里找当前 session 的 map_info_ex_seed 请求 body.

请求 body 格式: {"encryptKeyVersion":9,"info":"<base64>"}
找 pattern: "encryptKeyVersion":9,"info":"..."
"""
import re
from pathlib import Path
import pymem
from pymem import Pymem
import sys
sys.path.insert(0, str(Path(__file__).parent))
from mem_scan_seed import iter_regions, safe_read, find_wechat_appex_pids

PAT = re.compile(rb'\{"encryptKeyVersion":(\d+),"info":"([A-Za-z0-9+/=]{16,60})"\}')


def scan_pid(pid):
    try:
        pm = Pymem()
        pm.open_process_from_id(pid)
    except Exception as e:
        print(f"[{pid}] FAIL open: {e}")
        return []
    hits = []
    for base, size, _ in iter_regions(pm.process_handle):
        if size > 256 * 1024 * 1024: continue
        buf = safe_read(pm, base, size)
        if not buf: continue
        for m in PAT.finditer(buf):
            hits.append({
                "pid": pid,
                "addr": base + m.start(),
                "version": int(m.group(1)),
                "info_b64": m.group(2).decode(),
            })
    try: pm.close_process()
    except: pass
    return hits


def main():
    import argparse
    ap = argparse.ArgumentParser()
    ap.add_argument("--pid", type=int, default=None)
    args = ap.parse_args()

    pids = [args.pid] if args.pid else find_wechat_appex_pids()
    all_hits = []
    for pid in pids:
        hits = scan_pid(pid)
        print(f"[{pid}] {len(hits)} hits")
        all_hits.extend(hits)

    # Dedup
    seen = set()
    for h in all_hits:
        k = (h['version'], h['info_b64'])
        if k in seen: continue
        seen.add(k)
        print(f"pid={h['pid']} addr=0x{h['addr']:x} ver={h['version']} info={h['info_b64']}")


if __name__ == "__main__":
    main()
