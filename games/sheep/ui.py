"""羊了个羊 UI 文字识别 — OCR 兜底 + 启动期游戏检测.

模板匹配 (templates/ui/btn_*.png, 4 个按钮) 是首选, 这里 OCR 作为兜底:
  - 样式/分辨率变了模板就废, OCR 按文字匹配抗面板变化
  - 补上 3 个工具按钮 (移出/撤回/洗牌), 本来没模板

不自动点击工具按钮 (消耗有限次数道具), 只提供识别, 留给策略层决定.
"""
import re

from sheep_core.ocr import find_texts


# 游戏标题: 出现就视为"在游戏内" (主菜单 / 游戏中 / 结束屏都有这个 header)
GAME_TITLE_PATTERN = re.compile(r"羊了?个羊")

# play.py 主循环会点的按钮 (模板命中优先, 没命中时用这些 regex 兜底)
# 所有 regex 配合 re.search, 不需要 ^$ 锚
CLICKABLE_BUTTON_PATTERNS = {
    "btn_start":   re.compile(r"^(开始|继续)(游戏|挑战)$|^开始冒险$"),
    "btn_retry":   re.compile(r"^(再次|重新)(挑战|开始)$|^再玩一次$"),
    "btn_revive":  re.compile(r"看(视频|广告)|获得.+奖励|复活"),
    "btn_join":    re.compile(r"^加入"),
}

# 工具按钮: 识别但不自动点. 策略层以后要用就调 find_tool_buttons().
TOOL_BUTTON_PATTERNS = {
    "tool_move_out": re.compile(r"^移出$"),
    "tool_undo":     re.compile(r"^撤回$"),
    "tool_shuffle":  re.compile(r"^洗牌$"),
}


def verify_game_open(img_rgb, min_score=0.5):
    """窗口截图里有没有"羊了?个羊"标题 → 判是否在游戏内.

    返回命中 dict (text/center/score) 或 None. None 常见原因:
      - 游戏没打开 (窗口是微信主界面 / 其它小程序)
      - 正在看广告 (标题被广告铺满屏盖掉)
    """
    hits = find_texts(img_rgb, pattern=GAME_TITLE_PATTERN, min_score=min_score)
    if not hits:
        return None
    hits.sort(key=lambda h: -h["score"])
    return hits[0]


def find_button_ocr(img_rgb, patterns=None, min_score=0.5):
    """模板没命中时的 OCR 兜底. patterns 默认用 CLICKABLE_BUTTON_PATTERNS.

    返回 dict 与 find_ui_button 对齐: {name, x, y, w, h, center, score, text}.
    多个按钮都命中时, 取 score 最高者.
    """
    if patterns is None:
        patterns = CLICKABLE_BUTTON_PATTERNS
    hits = find_texts(img_rgb, pattern=None, min_score=min_score)
    if not hits:
        return None
    best = None
    for h in hits:
        for name, pat in patterns.items():
            if pat.search(h["text"]):
                cand = {**h, "name": name}
                if best is None or cand["score"] > best["score"]:
                    best = cand
                break
    return best


def find_tool_buttons(img_rgb, min_score=0.5):
    """识别工具条 (移出/撤回/洗牌). 返回 dict[name] = button_info, 未命中的缺省.

    留给策略层决定要不要点 — 这些道具有次数上限, 不能瞎用.
    """
    hits = find_texts(img_rgb, pattern=None, min_score=min_score)
    out = {}
    for h in hits:
        for name, pat in TOOL_BUTTON_PATTERNS.items():
            if name in out:
                continue
            if pat.search(h["text"]):
                out[name] = {**h, "name": name}
                break
    return out
