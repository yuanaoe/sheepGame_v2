# sheepGame_v2

微信小游戏「羊了个羊」自动化. 工程正在从"单游戏脚本"过渡为"通用小游戏自动化框架".

## 目录结构 (Phase 1 重构后)

```
play.py                 — 羊了个羊对局入口 (主循环, 广告检测, 教学模式)
sheep_core/             — 通用引擎: 窗口 / 截图 / 输入 / 会话 / 图像 / UI 模板
  __init__.py           — 加载即初始化 DPI + 防休眠 (整进程只设一次)
  window.py             — find_game_window(keyword) / get_window_rect(keyword) / capture(rect)
  session.py            — setup_session() / imwrite_u() / _Tee
  input.py              — mouse_click(x, y)
  image_utils.py        — imread_u / alpha_to_white / normalize_tile / get_font
  ui_match.py           — load_ui_templates(dir) / find_ui_button(img, tpls)

games/sheep/            — 羊了个羊插件
  tiles.py              — 模板库 + HSV 白卡检测 + 分类 + 可视化 (原 match_tile 游戏特定部分)
  detect.py             — SheepDetector (YOLO-det, BOARD/SLOT/DRAW bbox)
  strategy.py           — recommend / annotate_layers / lookahead_max_slot / GameStats
  classify.py           — YOLO-cls 推理壳

templates/              — icon 模板 (16 类) + ui/btn_*.png
runs/                   — YOLO 训练产物 (detect / cls 权重)
yolo_train/             — YOLO 训练辅助脚本
raw/test_NNN/           — 每局原始截图 + _play.log + _teach.jsonl
auto/test_NNN/          — 每局标注图
_analysis/              — 离线分析报告 (layer_algo.md / strategy_compare.md)
_trash/                 — 已弃用代码 (旧 sheep.py/match_tile.py/实验脚本)
_archive/               — 阶段性归档
```

## Phase 2 路线 (待做)

1. **精准层次识别** (当前 L2 启发式 → Occlusion DAG, 见 `_analysis/layer_algo.md`)
2. **引擎化 play.py**: 抽出 Engine 主循环, 通过 GamePlugin 接口对接各游戏
3. **OCR + 微信搜索层**: PaddleOCR 找"搜索"/游戏名/开始/继续/重新按钮

## 基础设施要点

- **DPI**: `SetProcessDpiAwareness(2)` + fallback (在 `sheep_core/__init__.py` 加载即设)
- **防休眠**: `SetThreadExecutionState(ES_CONTINUOUS|ES_SYSTEM_REQUIRED|ES_DISPLAY_REQUIRED)`
- **窗口截图**: `PrintWindow` 优先 (可避开遮挡), `ImageGrab` 回退
- **Unicode 路径写图**: `cv2.imencode` + `open(path,'wb').write(buf)` (cv2.imwrite 中文路径会炸)
- **诊断**: `sys.stdout` tee 到 `_play.log`, 不 shadow `print`

## 运行

```
python play.py        # 跑一局, 建 raw/test_NNN/ + auto/test_NNN/
```

入口 `main()` 里启动前等 3 秒让用户切到游戏窗口.
