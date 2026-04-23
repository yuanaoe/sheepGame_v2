"""扫描 / 拷贝 / 解密 微信 PC 小程序缓存 (.wxapkg).

PC 微信新版 (xwechat) 路径:
  %APPDATA%\\Tencent\\xwechat\\radium\\users\\<userHash>\\applet\\packages\\
     <wxAppId>\\<version>\\*.wxapkg

老版 WeChat 路径:
  %APPDATA%\\Tencent\\WeChat\\radium\\Applet\\...  (本机只有 sqlite db, 不是本体)

.wxapkg 磁盘上是 V1MMWX 格式 (加密). 解密算法 (BlackTrace 实现):
  PBKDF2-HMAC-SHA1(password=wxAppId, salt="saltiest", iter=1000, dkLen=32)
  前 1024 字节数据 = AES-128-CBC(data[6:6+1024], key=dk, iv=b"the iv: 16 bytes")
  剩余字节 = 每字节 XOR (wxAppId[-2]) 或 0x66 fallback
  解密后为标准 .wxapkg (0xBE 开头), 可用 wxappUnpacker 进一步解包出 js/images/json

用法:
  python scan_wxapp.py                                 # 列全部
  python scan_wxapp.py --appid wx693b4a44e1d81197     # 只看一个 (eg 羊了个羊)
  python scan_wxapp.py --copy harvest                 # 拷到本地 harvest/
  python scan_wxapp.py --decrypt harvest              # 解密到 harvest/decrypted/
  python scan_wxapp.py --appid <id> --copy --decrypt  # 一步到位
"""
from __future__ import annotations

import argparse
import datetime as dt
import os
import shutil
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent


def find_applet_roots() -> list[Path]:
    """返回所有可能的 applet/packages 根目录."""
    appdata = Path(os.environ.get("APPDATA", ""))
    candidates = [
        appdata / "Tencent" / "xwechat" / "radium" / "users",
        appdata / "Tencent" / "WeChat" / "radium" / "Applet",
    ]
    roots = []
    for base in candidates:
        if not base.exists():
            continue
        # users/<hash>/applet/packages
        for user_dir in base.iterdir():
            if not user_dir.is_dir():
                continue
            pkg = user_dir / "applet" / "packages"
            if pkg.exists():
                roots.append(pkg)
    return roots


def scan(roots: list[Path], appid_filter: str | None = None) -> list[dict]:
    """扫描每个 root 下所有 *.wxapkg, 返回按 mtime 倒序."""
    out = []
    for root in roots:
        for appid_dir in root.iterdir():
            if not appid_dir.is_dir():
                continue
            appid = appid_dir.name
            if appid_filter and appid != appid_filter:
                continue
            for ver_dir in appid_dir.iterdir():
                if not ver_dir.is_dir():
                    continue
                for pkg in ver_dir.glob("*.wxapkg"):
                    st = pkg.stat()
                    out.append({
                        "appid": appid,
                        "version": ver_dir.name,
                        "name": pkg.name,
                        "size": st.st_size,
                        "mtime": st.st_mtime,
                        "path": pkg,
                    })
    out.sort(key=lambda e: -e["mtime"])
    return out


def print_table(entries: list[dict]) -> None:
    if not entries:
        print("(无结果)")
        return
    print(f"{'修改时间':<20} {'AppId':<22} {'Ver':<6} {'Package':<40} {'Size':>10}")
    print("-" * 100)
    for e in entries:
        ts = dt.datetime.fromtimestamp(e["mtime"]).strftime("%Y-%m-%d %H:%M:%S")
        size_kb = e["size"] // 1024
        print(f"{ts:<20} {e['appid']:<22} {e['version']:<6} {e['name']:<40} {size_kb:>8} KB")


def copy_all(entries: list[dict], dest: Path) -> list[dict]:
    """拷到 dest/<appid>/<ver>/<name>.wxapkg, 返回新路径."""
    dest.mkdir(parents=True, exist_ok=True)
    new_entries = []
    for e in entries:
        sub = dest / e["appid"] / e["version"]
        sub.mkdir(parents=True, exist_ok=True)
        target = sub / e["name"]
        shutil.copy2(e["path"], target)
        new_entries.append({**e, "path": target})
        print(f"  copied -> {target}")
    return new_entries


def decrypt_wxapkg(src: Path, appid: str, dst: Path) -> bool:
    """V1MMWX 解密. 返回是否成功."""
    try:
        from Crypto.Cipher import AES
        from Crypto.Protocol.KDF import PBKDF2
        from Crypto.Hash import SHA1
    except ImportError:
        print("[!] 需要 pycryptodome: pip install pycryptodome")
        return False

    data = src.read_bytes()
    if data[:6] != b"V1MMWX":
        # 可能已经是解包格式 (0xBE), 直接拷过去
        if data[:1] == b"\xbe":
            dst.write_bytes(data)
            return True
        print(f"[!] {src.name} 不是 V1MMWX 也不是明文, skip")
        return False

    salt = b"saltiest"
    iv = b"the iv: 16 bytes"
    # AES-256-CBC 解前 1024 字节, 原文实际是 1023 字节 + 0x01 PKCS padding
    dk = PBKDF2(appid.encode(), salt, dkLen=32, count=1000,
                hmac_hash_module=SHA1)
    cipher = AES.new(dk, AES.MODE_CBC, iv)
    head_pt = cipher.decrypt(data[6:6 + 1024])[:-1]   # 去尾 padding 1B

    # 尾部: 位置 6+1024 开始按字节 XOR. 新版 xwechat: key = ord(appid[-2])
    xor_key = ord(appid[-2]) if len(appid) >= 2 else 0x66
    tail = bytes(b ^ xor_key for b in data[6 + 1024:])
    out = head_pt + tail
    # 若首字节不是 0xBE, 很可能 key 错或文件非标准
    if out[:1] != b"\xbe":
        print(f"[!] {src.name} 解密后 magic={out[0]:#x} (预期 0xBE), appId 可能错或这个包是纯插件资源")
    dst.write_bytes(out)
    return True


def decrypt_all(entries: list[dict], out_dir: Path) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    for e in entries:
        sub = out_dir / e["appid"] / e["version"]
        sub.mkdir(parents=True, exist_ok=True)
        dst = sub / e["name"]
        ok = decrypt_wxapkg(e["path"], e["appid"], dst)
        flag = "OK" if ok else "FAIL"
        print(f"  [{flag}] {e['appid']}/{e['version']}/{e['name']} -> {dst.name}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--appid", help="只处理指定 wxAppId")
    ap.add_argument("--copy", nargs="?", const="harvest", default=None,
                    help="拷贝包到本地目录 (默认 harvest/)")
    ap.add_argument("--decrypt", nargs="?", const="harvest/decrypted",
                    default=None,
                    help="解密到本地目录 (默认 harvest/decrypted/)")
    args = ap.parse_args()

    roots = find_applet_roots()
    if not roots:
        print("[!] 没找到微信 applet/packages 根目录, 检查微信是否装在默认位置")
        sys.exit(1)

    print(f"扫描根目录:")
    for r in roots:
        print(f"  {r}")
    print()

    entries = scan(roots, args.appid)
    print_table(entries)

    if args.copy is not None:
        dest = PROJECT_ROOT / args.copy
        print(f"\n>> 拷到 {dest}")
        entries = copy_all(entries, dest)

    if args.decrypt is not None:
        out = PROJECT_ROOT / args.decrypt
        print(f"\n>> 解密到 {out}")
        decrypt_all(entries, out)
        print(f"\n解密后的 .wxapkg (magic 0xBE) 需要 wxappUnpacker 进一步解包出 js/json/图片:")
        print(f"  git clone https://github.com/xuedingmiaojun/wxappUnpacker")
        print(f"  cd wxappUnpacker && npm install")
        print(f"  node wuWxapkg.js {out}/<appid>/<ver>/*.wxapkg")


if __name__ == "__main__":
    main()
