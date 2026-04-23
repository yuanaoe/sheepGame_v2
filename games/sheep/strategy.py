"""羊了个羊 Stage A: 单步贪心策略 + 对局统计.

输入: board hits + slot hits
输出: 建议点哪一张 + 理由

可点击判定: 堆叠遮挡 (后放的卡盖住前放的卡下半部分).
打分: 凑齐消除 > 接近凑齐 > 新开类
失败预警: slot 满 7 且无凑齐可能 → 游戏失败
"""
import time
from collections import Counter
from dataclasses import dataclass, field

import cv2

SLOT_CAPACITY = 7
MAX_SINGLETONS = 3            # 槽里"单枝"(备胎) 类别数 <= 这个 (攻略: 不超过 3 张)
X_OVERLAP_RATIO = 0.50        # x 方向重叠 >= 这比例算"同一列堆"
FULL_CARD_HEIGHT = 85         # 整卡理论高度 (真实游戏像素)
Y_STACK_MIN_OFFSET = 15       # 两张卡 y0 差 >= 这才算"不同层"
# 新开动作的层深惩罚: L1 首选, L2/L3 点了下一步也推不动底下的卡
LAYER_PEN_NEW = {"L1": 0, "L2": 20, "L2?": 40, "L3": 80}
# slot 剩余空间动态惩罚 (remaining = 7 - slot_n - dead_stock)
SLOT_PEN_BY_REM = {3: 50, 2: 150, 1: 400}   # remaining 越小惩罚越陡
SLOT_PEN_OVERFLOW = 1000                    # remaining <= 0 视同禁止新开
# 前瞻 bonus: 消掉 hit 后暴露的下层是我 slot 已有的 → 加分
PROSPECT_BONUS_IN2 = 80   # 暴露的 name 在 slot 已 2 张 (下步能直接消 3)
PROSPECT_BONUS_IN1 = 40   # 暴露的 name 在 slot 已 1 张 (下步能凑 2)
PROSPECT_DEPTH2_DECAY = 0.5   # 第二层前瞻 bonus 衰减系数
# 凑 2 死路: 凑完 2 张后全局同类剩余 < 1 (= 整局再接不到第 3 张)
PEN_PAIR_DEADEND = 300
# 凑 2 深卡: 全局同类还够 3 张, 但 L1 可见只有 1 张 (第 3 张压在 L2/L3 下, 短期拿不到)
PEN_PAIR_DEEPSTUCK = 150
# 稀缺预警: 新开时全局同类 < 3 (= 消 3 凑不齐, 进 slot 就是死)
PEN_SCARCE = 200
# 开局凑 3 潜力 bonus: slot=0 时板面 L1 同类 >= 3 → 有直通消 3 路径
BONUS_OPEN_TRIPLE = 60
# 凑 2 畅通 bonus: 凑 2 时板面 L1 同类 >= 2 (含自身, 即凑完后还能接 1 张)
BONUS_PAIR_FLUENT = 50
# 地点偏好: 板面中心区 L1 新开 +X (中心下方 L2 更多, 解锁收益高)
BOARD_CENTER = (431, 718)    # BOARD_BBOX (164,360,698,1076) 的几何中心
CENTER_RADIUS = 150          # 曼哈顿距离 <= 这个像素算"中心区"
BONUS_CENTER = 15
# 逼近最想要: L1 候选的相邻非 L1 邻居里有 slot 想要的类 → 加分 (哪怕拿不到 L2/L3,
# 点掉挨着它的 L1 也是在向它靠近)
UNLOCK_BONUS_WANT_TRIPLE = 100   # 邻居在 slot 已 2 张 (解锁 = 下步直接消 3)
UNLOCK_BONUS_WANT_PAIR = 40      # 邻居在 slot 已 1 张 (解锁 = 下步凑 2)


def _x_overlap_ratio(a, b):
    """两 bbox 的 x 重叠占较小者的比例."""
    ax0, _, ax1, _ = a
    bx0, _, bx1, _ = b
    ix0, ix1 = max(ax0, bx0), min(ax1, bx1)
    inter = max(0, ix1 - ix0)
    small = min(ax1 - ax0, bx1 - bx0)
    return inter / small if small > 0 else 0


# L2 判定: 非 L1 的 hit 若 bbox 与任一 L1 的 (x, y) 间隙均 <= 这像素 → L2 (紧挨)
L2_ADJ_GAP = 15


def _match_l1_bbox(card_bbox, l1_bboxes, overlap_frac=0.5):
    """YOLO hit 与某个 HSV L1 bbox 相交面积占 hit 比 >= overlap_frac → 判 L1."""
    cx0, cy0, cx1, cy1 = card_bbox
    ccx = (cx0 + cx1) // 2
    ccy = (cy0 + cy1) // 2
    card_area = max(1, (cx1 - cx0) * (cy1 - cy0))
    for b in l1_bboxes:
        x, y, w, h = b[:4]
        lx1, ly1 = x + w, y + h
        if not (x <= ccx <= lx1 and y <= ccy <= ly1):
            continue
        ix0, iy0 = max(cx0, x), max(cy0, y)
        ix1, iy1 = min(cx1, lx1), min(cy1, ly1)
        inter = max(0, ix1 - ix0) * max(0, iy1 - iy0)
        if inter / card_area >= overlap_frac:
            return True
    return False


def _bbox_gap_axes(a, b):
    """两 bbox 沿 x/y 轴的最短间隙 (重叠则 0)."""
    ax0, ay0, ax1, ay1 = a
    bx0, by0, bx1, by1 = b
    dx = max(0, bx0 - ax1, ax0 - bx1)
    dy = max(0, by0 - ay1, ay0 - by1)
    return dx, dy


def _pos_key(hit, bucket=5):
    """用 center 坐标分桶做位置键, 按位置去重."""
    cx, cy = hit["center"]
    return (cx // bucket, cy // bucket)


def annotate_layers(hits, l1_bboxes=None):
    """给每张卡加 layer 字段 (in-place + return).

    L1 = HSV 白卡直接命中.
    L2 = 从每个 L1 出发枚举其邻居 (bbox 间隙 <= L2_ADJ_GAP),
         不包括 L1 本身, 多个 L1 共享的邻居按位置去重.
    L3 = 剩下的.
    无 l1_bboxes 时全部置 L1 (保守不过滤).
    """
    if not hits:
        return hits
    if not l1_bboxes:
        for h in hits:
            h["layer"] = "L1"
        return hits

    # 步 1: 标 L1
    is_l1 = [False] * len(hits)
    for i, h in enumerate(hits):
        if _match_l1_bbox(h["bbox"], l1_bboxes):
            h["layer"] = "L1"
            is_l1[i] = True

    # 步 2: 从每个 L1 bbox 出发, 找非 L1 的紧挨邻居, 按位置桶去重到 l2_idx
    l2_idx = set()
    seen_pos = set()
    for lb in l1_bboxes:
        x, y, w, ht = lb[:4]
        lbb = (x, y, x + w, y + ht)
        for i, h in enumerate(hits):
            if is_l1[i] or i in l2_idx:
                continue
            dx, dy = _bbox_gap_axes(h["bbox"], lbb)
            if dx <= L2_ADJ_GAP and dy <= L2_ADJ_GAP:
                k = _pos_key(h)
                if k in seen_pos:
                    continue
                seen_pos.add(k)
                l2_idx.add(i)

    # 步 3: 非 L1 里不在 L2 集合的 → L3
    for i, h in enumerate(hits):
        if is_l1[i]:
            continue
        h["layer"] = "L2" if i in l2_idx else "L3"
    return hits


def cards_under(hit, all_cards):
    """消掉 hit 后暴露的下层卡 (x 方向重叠 + hit 在上方压住).

    判定同 is_clickable 反过来: hit 的卡身 y 区间覆盖到 other 的顶 y0.
    用于两层前瞻.
    """
    ax0, ay0, _, _ = hit["bbox"]
    under = []
    for other in all_cards:
        if other is hit:
            continue
        if _x_overlap_ratio(hit["bbox"], other["bbox"]) < X_OVERLAP_RATIO:
            continue
        ox0, oy0, _, _ = other["bbox"]
        if ay0 + Y_STACK_MIN_OFFSET <= oy0 <= ay0 + FULL_CARD_HEIGHT:
            under.append(other)
    return under


def compute_dead_stock(slot_counter, board_hits, draw_hits):
    """slot 里某类要凑 3 张, 板面+draw 同类剩余不够 → 该类在 slot 里是死库存.

    返回 (dead_slots, dead_names, total_counter):
      dead_slots    = 死库存永占的 slot 格数
      dead_names    = 死库存涉及的类名列表 (供日志)
      total_counter = board 全层 + draw 同名计数 (供稀缺/死路判断复用)
    """
    total = Counter(h["name"] for h in board_hits)
    total.update(h["name"] for h in draw_hits)
    dead = 0
    dead_names = []
    for name, k in slot_counter.items():
        needed = 3 - k
        if total.get(name, 0) < needed:
            dead += k
            dead_names.append(name)
    return dead, dead_names, total


def neighbor_unlock_bonus(l1_hit, all_board_hits, slot_counter):
    """L1 hit 的相邻非 L1 卡里, 有 slot 想要的类 → 加分 (启发式逼近).

    不判定 "是否真能解锁" (L2 可能还有其他 L1 压住), 只要挨着就加 —
    多个 L1 都挨着同一张 L2, 多点几次就会把它挖出来.
    """
    bonus = 0
    tags = []
    seen_pos = set()
    for h in all_board_hits:
        if h is l1_hit or h.get("layer") == "L1":
            continue
        dx, dy = _bbox_gap_axes(l1_hit["bbox"], h["bbox"])
        if dx > L2_ADJ_GAP or dy > L2_ADJ_GAP:
            continue
        k = _pos_key(h)
        if k in seen_pos:
            continue
        seen_pos.add(k)
        cnt = slot_counter[h["name"]]
        if cnt >= 2:
            bonus += UNLOCK_BONUS_WANT_TRIPLE
            tags.append(f"+邻{h['name']}消3_{UNLOCK_BONUS_WANT_TRIPLE}")
        elif cnt == 1:
            bonus += UNLOCK_BONUS_WANT_PAIR
            tags.append(f"+邻{h['name']}凑2_{UNLOCK_BONUS_WANT_PAIR}")
    return bonus, "".join(tags)


def prospect_bonus_2level(hit, slot_counter, all_board_hits):
    """两层前瞻: 消 hit 暴露第一层 under; 每个 under 再暴露第二层.
    第二层 bonus 衰减 PROSPECT_DEPTH2_DECAY. 同一张卡 (id) 只算一次.
    """
    bonus = 0
    tags = []
    seen = {id(hit)}

    level1 = [u for u in cards_under(hit, all_board_hits) if id(u) not in seen]
    for u in level1:
        seen.add(id(u))
        un = u["name"]
        k = slot_counter[un]
        if k >= 2:
            bonus += PROSPECT_BONUS_IN2
            tags.append(f"+解{un}消3{PROSPECT_BONUS_IN2}")
        elif k == 1:
            bonus += PROSPECT_BONUS_IN1
            tags.append(f"+解{un}凑2{PROSPECT_BONUS_IN1}")

    for u in level1:
        level2 = [uu for uu in cards_under(u, all_board_hits)
                  if id(uu) not in seen]
        for uu in level2:
            seen.add(id(uu))
            un = uu["name"]
            k = slot_counter[un]
            if k >= 2:
                v = int(PROSPECT_BONUS_IN2 * PROSPECT_DEPTH2_DECAY)
                bonus += v
                tags.append(f"+深解{un}消3{v}")
            elif k == 1:
                v = int(PROSPECT_BONUS_IN1 * PROSPECT_DEPTH2_DECAY)
                bonus += v
                tags.append(f"+深解{un}凑2{v}")

    return bonus, "".join(tags)


def is_clickable(card, all_cards):
    """卡可点 iff 没有其他卡在 x 方向相交 且 y0 落在 card 整卡区内."""
    ax0, ay0, _, _ = card["bbox"]
    for other in all_cards:
        if other is card:
            continue
        ox0, oy0, _, _ = other["bbox"]
        if _x_overlap_ratio(card["bbox"], other["bbox"]) < X_OVERLAP_RATIO:
            continue
        # other 的卡顶 y0 落在 card 整卡 y 区间内 → other 压住 card 下半
        if ay0 + Y_STACK_MIN_OFFSET <= oy0 <= ay0 + FULL_CARD_HEIGHT:
            return False
    return True


def filter_clickable(board):
    return [h for h in board if is_clickable(h, board)]


def score_candidate(hit, slot_counter, clickable_by_name, slot_n,
                    singletons_n, source, all_board_hits, dead_stock,
                    total_counter):
    """给一张可点卡打分 + 给出理由.

    source: "draw" 抽卡区 / "tower" 塔区.
    优先级: 消 3 > 凑 2 > 新开, 抽卡区 +300.
    slot 压: 按"有效剩余"(7 - slot_n - dead_stock) 指数扣.
    前瞻: 消掉 hit 暴露的下层是 slot 已有类 → 加 bonus.
    凑 2 死路/稀缺: 凑完/新开后全局同类接续不够 → 重扣.
    开局偏好: slot=0 且板面 L1 同类 >= 3 → 小 bonus 鼓励走直通凑 3.
    """
    name = hit["name"]
    in_slot = slot_counter[name]
    on_board = clickable_by_name.get(name, 0)   # L1 + draw 候选池同类数 (含自身)
    total_rem = total_counter.get(name, 0)      # 全层 board + draw 同类数 (含自身)

    # 基础分
    if in_slot >= 2:
        base = 1000; tag = f"消 3 (槽 {in_slot}→0)"
    elif in_slot == 1:
        base = 500 + on_board * 5; tag = f"凑 2 (槽 {in_slot}→2, 板同类 {on_board})"
        # 腾挪: 凑 2 畅通 (凑完后还能接续到 3) → 加分, 区分多张同名候选
        if on_board >= 2:
            base += BONUS_PAIR_FLUENT
            tag += f"+畅通{BONUS_PAIR_FLUENT}"
    else:
        base = 100 + on_board * 20; tag = f"新开 (板同类 {on_board})"
        # 开局偏好: slot 空 + L1 同类 >= 3 → 直通消 3 路径, 加分
        if slot_n == 0 and on_board >= 3:
            base += BONUS_OPEN_TRIPLE
            tag += f"+开局凑3潜力{BONUS_OPEN_TRIPLE}"

    # 抽卡区优先
    loc_bonus = 300 if source == "draw" else 0
    loc_tag = "[draw]" if source == "draw" else ""

    pressure_pen = 0
    pen_tag = ""

    # slot 动态压力: 用"有效占用" = slot_n + dead_stock, 剩余越小扣越狠
    if in_slot == 0:
        effective = slot_n + dead_stock
        remaining = SLOT_CAPACITY - effective
        if remaining <= 0:
            pressure_pen += SLOT_PEN_OVERFLOW
            pen_tag += f"-爆slot{SLOT_PEN_OVERFLOW}"
        elif remaining in SLOT_PEN_BY_REM:
            p = SLOT_PEN_BY_REM[remaining]
            pressure_pen += p
            pen_tag += f"-剩{remaining}格{p}"
        if dead_stock > 0 and pressure_pen > 0:
            pen_tag += f"(死{dead_stock})"

    # 备胎过多 (和死库存正交)
    if in_slot == 0 and singletons_n >= MAX_SINGLETONS:
        pressure_pen += 150
        pen_tag += "-备胎多150"

    # 层深惩罚: 候选本已过滤到 L1, 这里基本是 0, 留着保险
    if in_slot == 0 and source == "tower":
        layer = hit.get("layer", "L1")
        layer_pen = LAYER_PEN_NEW.get(layer, 0)
        if layer_pen:
            pressure_pen += layer_pen
            pen_tag += f"-{layer}层{layer_pen}"

    # 凑 2 死路: 凑完后全局同类 (含自身) < 2 → 整局接不到第 3 张
    # 凑 2 深卡: 全局够 3, 但 L1 可见只有 1 (含自身) → 第 3 张压深, 短期拿不到
    if in_slot == 1:
        if total_rem < 2:
            pressure_pen += PEN_PAIR_DEADEND
            pen_tag += f"-凑2死路{PEN_PAIR_DEADEND}"
        elif on_board < 2:
            pressure_pen += PEN_PAIR_DEEPSTUCK
            pen_tag += f"-凑2深卡{PEN_PAIR_DEEPSTUCK}"

    # 稀缺预警: 新开时全局同类 (含自身) < 3 → 这把凑不齐消 3
    if in_slot == 0 and total_rem < 3:
        pressure_pen += PEN_SCARCE
        pen_tag += f"-稀缺{total_rem}张{PEN_SCARCE}"

    # 地点偏好: 板面中心区 L1 新开, tie-break 加分 (中心下 L2 多, 解锁收益)
    if in_slot == 0 and source == "tower":
        cx, cy = hit["center"]
        dist = abs(cx - BOARD_CENTER[0]) + abs(cy - BOARD_CENTER[1])
        if dist <= CENTER_RADIUS:
            pressure_pen -= BONUS_CENTER   # 负扣 = 加分
            pen_tag += f"+中心{BONUS_CENTER}"

    # 两层递归前瞻: 消掉 hit 暴露下层, 是 slot 已有的 → 加分; 再递归 1 层 (衰减 0.5)
    prospect_bonus = 0
    prospect_tag = ""
    unlock_bonus = 0
    unlock_tag = ""
    if source == "tower":
        prospect_bonus, prospect_tag = prospect_bonus_2level(
            hit, slot_counter, all_board_hits)
        # 逼近启发: 本 L1 邻居里有 slot 想要的 L2/L3 → 加分
        unlock_bonus, unlock_tag = neighbor_unlock_bonus(
            hit, all_board_hits, slot_counter)

    score = (base + loc_bonus + prospect_bonus + unlock_bonus
             + hit["conf"] - pressure_pen)
    reason = f"{loc_tag}{name} {tag}{pen_tag}{prospect_tag}{unlock_tag}".strip()
    return score, reason


def recommend(board_hits, slot_hits, draw_hits=None, img_bgr=None):
    """返回 (target, reason, status).

    img_bgr (可选): 传了就用 HSV 白卡连通域标 L1 (最稳), 否则按高度近似.
    """
    draw_hits = draw_hits or []
    # 方阵卡标层 (抽卡/槽独立, 不需要)
    if board_hits and "layer" not in board_hits[0]:
        l1_bboxes = None
        if img_bgr is not None:
            from games.sheep.tiles import find_tile_bboxes
            img_rgb = cv2.cvtColor(img_bgr, cv2.COLOR_BGR2RGB)
            l1_bboxes = find_tile_bboxes(img_rgb)
        annotate_layers(board_hits, l1_bboxes=l1_bboxes)
    slot_counter = Counter(h["name"] for h in slot_hits)
    slot_n = len(slot_hits)
    # 备胎 = 槽里数量为 1 的类别
    singletons_n = sum(1 for v in slot_counter.values() if v == 1)
    # 死库存: slot 里某类 board+draw 同类凑不齐剩下的 → 永占 slot 格
    dead_stock, dead_names, total_counter = compute_dead_stock(
        slot_counter, board_hits, draw_hits)

    # 候选只认 L1 (HSV 白卡认证), YOLO 检出的 L2/L3 幽灵不要.
    # 老 is_clickable 的 stacking 启发式对窄图标误判太多, 用 HSV L1 为准.
    tower_clickable = [h for h in board_hits if h.get("layer") == "L1"]
    # 抽卡区的卡视为全部可点 (本来就独立, 无堆叠)
    candidates = [(h, "draw") for h in draw_hits] + \
                 [(h, "tower") for h in tower_clickable]

    if not candidates:
        if slot_n == 0 and not board_hits and not draw_hits:
            return None, "全部消完, 胜利", "win"
        return None, "无可点卡, 异常", "stuck"

    # 槽满 7 检查: 只做候选过滤, 不宣判 fail
    # (YOLO 瞬时误识别 / 消 3 动画未完都会看到 7/7, 真失败由游戏的重试/复活 UI 接)
    if slot_n >= SLOT_CAPACITY:
        elim = [(h, s) for (h, s) in candidates if slot_counter[h["name"]] >= 2]
        if not elim:
            return None, "槽满 7 且无凑齐可能 (等游戏 UI 确认)", "stuck"
        candidates = elim

    clickable_by_name = Counter(h["name"] for (h, _) in candidates)
    scored = []
    for (h, source) in candidates:
        sc, rsn = score_candidate(h, slot_counter, clickable_by_name,
                                   slot_n, singletons_n, source,
                                   board_hits, dead_stock, total_counter)
        scored.append((sc, rsn, h))
    scored.sort(key=lambda t: -t[0])
    best_score, best_reason, best_hit = scored[0]
    dead_info = f" 死={dead_stock}{dead_names}" if dead_stock else ""
    return best_hit, f"{best_reason} [score={best_score:.2f}]{dead_info}", "ok"


def lookahead_max_slot(board_hits, slot_hits, draw_hits=None, steps=3):
    """贪心模拟未来 N 步, 返回这期间 slot 大小的峰值.

    每步调 recommend() 取最优, 按候选类型更新 slot/board:
      in_slot >= 2 → 消 3 (slot -2, 目标出板)
      in_slot == 1 → 凑 2 (slot +1)
      in_slot == 0 → 新开 (slot +1)
    目标若来自抽卡区则从 draw 移除, 否则从 board.
    layer 字段保持不变 (近似, 不重算 HSV/邻接).
    """
    st_slot = list(slot_hits)
    st_board = list(board_hits)
    st_draw = list(draw_hits or [])
    max_size = len(st_slot)
    for _ in range(steps):
        target, _, status = recommend(st_board, st_slot, st_draw, img_bgr=None)
        if target is None or status in ("win", "fail"):
            break
        nm = target["name"]
        st_board = [h for h in st_board if h is not target]
        st_draw = [h for h in st_draw if h is not target]
        slot_c = Counter(h["name"] for h in st_slot)
        if slot_c[nm] >= 2:
            rm, ns = 0, []
            for h in st_slot:
                if h["name"] == nm and rm < 2:
                    rm += 1
                    continue
                ns.append(h)
            st_slot = ns
        else:
            st_slot.append(target)
        max_size = max(max_size, len(st_slot))
    return max_size


@dataclass
class GameStats:
    """对局统计, 用于后续策略评分/自动化调优.

    核心思想: 活得越久 = 策略越好. 这些字段是将来打分/自优化的信号源.
    """
    steps: int = 0                    # 已执行多少步 (点击次数)
    eliminations: int = 0             # 凑齐消除发生次数
    board_cleared: int = 0            # 通过消除减少的牌总数 (= eliminations * 3)
    stuck_avoided: int = 0            # 预警到"槽快满"主动让路的次数
    start_wall_time: float = field(default_factory=time.time)
    end_wall_time: float = 0.0
    result: str = "running"           # running / win / fail / stuck
    last_slot_size: int = 0           # 最后一次更新的槽占用

    def on_step(self, target, slot_before, slot_after, status):
        self.steps += 1
        if len(slot_after) < len(slot_before):
            # 槽里物品减少 = 发生了消除
            self.eliminations += 1
            self.board_cleared += 3
        self.last_slot_size = len(slot_after)
        if status in ("win", "fail", "stuck"):
            self.result = status
            self.end_wall_time = time.time()

    @property
    def duration(self):
        end = self.end_wall_time or time.time()
        return end - self.start_wall_time

    def score(self):
        """策略得分: 存活步数 + 消除奖励 - 失败惩罚.
        这是自动化调参要优化的目标.
        """
        s = self.steps + self.eliminations * 5
        if self.result == "win":
            s += 100
        elif self.result == "fail":
            s -= 20
        return s

    def summary(self):
        return (f"steps={self.steps} elim={self.eliminations} "
                f"cleared={self.board_cleared} slot={self.last_slot_size}/7 "
                f"result={self.result} dur={self.duration:.2f}s "
                f"score={self.score()}")


if __name__ == "__main__":
    import os
    from pathlib import Path
    # __main__: 切回项目根, 这样相对 test111/ 路径能读到
    os.chdir(Path(__file__).resolve().parents[2])
    from games.sheep.detect import SheepDetector
    from sheep_core.image_utils import imread_u

    det = SheepDetector()
    for name in ["step_007.png", "step_044.png", "step_057.png",
                 "step_080.png", "step_094.png", "step_138.png"]:
        img = imread_u(f"test111/{name}")
        if img is None:
            print(f"  skip {name}"); continue
        r = det.detect_all(img)
        target, reason, status = recommend(r["board"], r["slot"], r["draw"],
                                            img_bgr=img)
        clickable = filter_clickable(r["board"])
        layer_dist = Counter(h["layer"] for h in r["board"])
        click_layer = Counter(h["layer"] for h in clickable)
        print(f"\n=== {name}: board {len(r['board'])}, "
              f"clickable {len(clickable)}/{len(r['board'])}, "
              f"draw {r['draw_count']}, slot {r['slot_count']}/7 ===")
        print(f"  层分布: {dict(layer_dist)}  (可点卡层: {dict(click_layer)})")
        print(f"  draw: {r['draw_names']}  slot: {r['slot_names']}")
        l1_unclickable = [h for h in r["board"]
                          if h["layer"] == "L1" and h not in clickable]
        non_l1_clickable = [h for h in clickable if h["layer"] != "L1"]
        if l1_unclickable:
            print(f"  [!] L1 但不可点: "
                  f"{[(h['name'], h['bbox']) for h in l1_unclickable]}")
        if non_l1_clickable:
            print(f"  [!] 非 L1 但可点: "
                  f"{[(h['name'], h['layer'], h['bbox']) for h in non_l1_clickable]}")
        print(f"  status: {status}")
        if target:
            print(f"  建议: {target['name']} @ {target['center']} "
                  f"conf={target['conf']:.3f} layer={target.get('layer','-')}")
        print(f"  理由: {reason}")
