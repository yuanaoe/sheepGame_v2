"""Scan all WeChatAppEx subprocesses for sheep-specific strings to find
which pid currently hosts the game.
"""
import sys
import subprocess
from pathlib import Path

import pymem
from pymem import Pymem

sys.path.insert(0, str(Path(__file__).parent))
from mem_scan_seed import iter_regions, safe_read, find_wechat_appex_pids

KEYWORDS = [
    b"serverMapPlayInfo",
    b"mapSeed2",
    b"playLevelNum",
    b"gameIsWin",
    b"initAesJs",
    b"wx141bfb9b73c970a9",
    b"encryptKeyVersion",
    b"getLatestUserKey",
    b"map_info_ex_seed",
]


def scan_pid(pid):
    try:
        pm = Pymem()
        pm.open_process_from_id(pid)
    except Exception as e:
        return {"error": str(e)}

    hit_counts = {kw: 0 for kw in KEYWORDS}
    total = 0
    n_regions = 0
    for base, size, _ in iter_regions(pm.process_handle):
        if size > 256 * 1024 * 1024:
            continue
        buf = safe_read(pm, base, size)
        if not buf:
            continue
        total += len(buf); n_regions += 1
        for kw in KEYWORDS:
            hit_counts[kw] += buf.count(kw)

    try: pm.close_process()
    except: pass

    return {"total_mb": total // 1024 // 1024, "regions": n_regions, "hits": hit_counts}


def main():
    pids = find_wechat_appex_pids()
    print(f"pids: {pids}", flush=True)

    results = []
    for pid in pids:
        print(f"\n--- pid {pid} ---", flush=True)
        r = scan_pid(pid)
        if "error" in r:
            print(f"  ERROR: {r['error']}", flush=True)
            continue
        print(f"  {r['total_mb']}MB / {r['regions']} regions", flush=True)
        total_hits = sum(r['hits'].values())
        print(f"  total keyword hits: {total_hits}", flush=True)
        for kw, cnt in r['hits'].items():
            if cnt:
                print(f"    {kw.decode()}: {cnt}", flush=True)
        results.append((pid, total_hits, r))

    # Rank by total hits
    results.sort(key=lambda x: -x[1])
    print(f"\n=== TOP SHEEP PIDS (by keyword hits) ===", flush=True)
    for pid, hits, r in results[:5]:
        print(f"pid {pid}: {hits} total hits ({r['total_mb']}MB)", flush=True)


if __name__ == "__main__":
    main()
