# Sheep API / Seed Findings — 2026-04-22

## 网络架构

| Host | 用途 |
|---|---|
| `cat-match.easygame2021.com` | 游戏主 API (/sheep/v1/...) |
| `cat-match-static.easygame2021.com` | 静态配置 (baseconfig, gd_board_data, ...) |
| `joyo-api.easygame2021.com` | 商店/子系统 |
| `joyo-avatar.easygame2021.com` | 头像 CDN |
| `shu.easygame2021.com` | 同步/埋点 (/sync/xcx) |
| `<cfgHost>/maps/<md5>.map` | 关卡二进制 CDN (走 cc.assetManager) |

## 关卡下发链路

### ① map_info_ex (明文 JSON)
`GET https://cat-match.easygame2021.com/sheep/v1/game/map_info_ex?matchType=<N>&req_id=-1&use_item=0&is_restart=false`

Headers: `t` = JWT token (uid, exp, code, ...)

Response:
```json
{
  "err_code": 0,
  "data": {
    "map_md5":    ["<hash1>", "<hash2>"],
    "map_seed":   [0, 0, 0, 0],
    "map_seed_2": "AZZKqx7bxNV",
    "need_seed":  true,
    "need_wx_encrypt": true,
    "match_data": "",
    ...
  }
}
```

### ② .map 下载 (二进制, 走 cc.assetManager → WinINet, 吃系统代理)
`GET /maps/<md5>.map`

格式 (详见 parse_map.py):
- `[0..5]` = `.map\n`
- `[5..21]` = 16B header (md5/version/length)
- `[21..]` = protobuf `GameMap`

### ③ map_info_ex_seed (AES-OFB 加密 protobuf)
`POST https://cat-match.easygame2021.com/sheep/v1/game/map_info_ex_seed?isByte=true`

Request body: `{"encryptKeyVersion": 9, "info": "<base64>"}`

info 解码后 = 1-byte 协议头 (0x01) + 2-byte ? + AES-OFB(protobuf `C2SS_GetSeed {seed: "AZZKqx7bxNV"}`)

Response: `application/octet-stream` ~38B = 1-byte header + 2-byte ? + AES-OFB(protobuf `SS2C_GetSeedAck`)

`SS2C_GetSeedAck` 包含解密后的真 `mapSeed[4] int32` + `mapSeed2`.

## 加密细节

```js
// aes-js bundle, from game.js
function r() {
  if (s) return s;
  const mgr = wx.getUserCryptoManager();
  mgr.getLatestUserKey({success: e => {
    s = {version: e.version, encryptKey: utf8.toBytes(e.encryptKey),
         iv: utf8.toBytes(e.iv), expireTime: e.expireTime};
  }});
}

encryptPacketOFB(e) =>
  new aesjs.ModeOfOperation.ofb(s.encryptKey, s.iv).encrypt(e)

// postToServer 里:
let r = pb.encode(msg).finish();
r[0] = 1;  // protocol marker
if (need_encrypt) {
  const {encryptedData, encryptKeyVersion} = encryptPacketOFB(r.slice(3));
  r.set(encryptedData, 3);  // 前 3B 保持明文, 加密 payload 写回
}
body = {encryptKeyVersion, info: base64(r)};
```

**关键**: key/iv **由 `wx.getUserCryptoManager` 动态拉取**, 按 user + version 轮换, **不在 game.js 静态数据里**. 纯离线解密不可行.

## 游戏模式路由 (mapUrls 表)

```js
{
  GAMEDAILY:     "/sheep/v1/game/map_info_ex",
  GAMETOPIC:     "/sheep/v1/game/topic/game_start",
  GAMEFOLD:      "/sheep/v1/game/tag/game/start",
  GAME_WORLD:    "/sheep/v1/game/world/game_start",
  REFLUX:        "/sheep/v1/game/limited/game_start",
  GAME_Zodiac:   "/sheep/v1/game/zodiac/game_start",
  GAME_StackCard:"/sheep/v1/game/stack_card/..."
}
```

每个模式的 `decoder`: 通常 `GameMap`, StackCard 用 `StackCardGameMap`.

## 提取 seed 的剩余路线

1. **重打包 wxapkg** — 改 game.js 在 `setSeed(realSeed)` 后写 `wx.setStorageSync('_seed_dump', ...)`, 重加密成 wxapkg 替换原包. 难点: 重加密后能否通过微信校验.
2. **进程内存 hook** — 从微信 XWEB 进程抓 V8 堆里 `SheepPlayStage.instance.serverMapPlayInfo`. 需 Frida 或类似.
3. **放弃 seed, 用视觉 + layer 做 simulator** — 只搜索"看得见的层", 短视 MCTS. 不需要预知下层卡.

## 已抓包文件

`capture/out/` 目录:
- ~80+ JSON (map_info_ex、游戏启动初始化序列、用户状态等)
- 2 个 0B `.map` (304 Not Modified, 本地 temp/ 有完整副本)

## 本次 session 副作用已清理

- [x] 系统代理已关闭
- [x] mitmproxy CA 从用户根证书删除
- [x] mitmdump 进程停止
