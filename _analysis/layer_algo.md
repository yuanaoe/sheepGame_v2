# 精准层次识别算法 — 调研 + 方案

> 背景: 当前 `strategy.annotate_layers` (L1=HSV 白卡直接命中, L2=bbox 到任一 L1 的 x/y 间隙同时 ≤ 15px, L3=剩下的) 对 L2 误判率较高, 且完全无法区分 L3/L4/L5。本报告基于 `raw/test_02{1,2,4,5,6}` 的截图目测, 给出 3 个候选方案, 以及一个 30–60 min 落地 checklist。

---

## 0. 术语与假设 (先统一语言)

- **整卡框 (full card bbox)**: 一张卡完整露出时 YOLO + HSV 连通域看到的矩形, 宽高约 `76 x 85` (= `FULL_CARD_HEIGHT=85`)。图标居中, 左右各 ~5px 白边, 下方 ~10px 厚度带。
- **顶面 (top face)**: 白色亮面 + 彩色图标区。YOLO 主要靠它识别。
- **厚度边 (thickness band)**: 每张卡底部灰条, 下一层卡被它盖住时, 下一层会丢失它顶面的下半。
- **L_k**: 卡 k 上方压着 k-1 张别的卡。
- **遮挡方向**: 游戏里是"后放的卡盖住前放的卡的下半 + 右半"(轻微向右下错位), 即 "上卡 的 (x0, y0) ≈ 下卡的 (x0+dx, y0+dy)", 经验 `dx ∈ [-20, +40]`, `dy ∈ [18, 45]` (= `Y_STACK_MIN_OFFSET`≈15 左右)。

---

## 1. 失败案例挖掘

挑了 5 张代表性图片, 目测标真层次, 与现行 `annotate_layers` 的结果 (见 `_play.log` 里每行 `board=X L1=Y`) 对照。

### Case 1 — 大方阵形成初期 (L2 被严重漏判)

[raw/test_026/step_019.png](../raw/test_026/step_019.png)

- 现状日志: `#019 board=67 L1=31 draw=0 slot=0/7`。67 张卡里只有 31 张被判 L1, 剩下 36 张一律 L2/L3 混。
- 目测真值 (粗数): 方阵顶层 ~ 27–30 张, 第二层 ~ 18–22 张, 第三层 ~ 12 张, 第四层 ~ 4–5 张。YOLO 在这一步大概率会把第二层里"下半部被上卡盖住但上半部彩色清晰"的卡也检出来, 但 HSV 白卡阈值 (S<70, V>200) 对下半被盖的卡失效, 它们的白卡连通域不完整 → 不进 L1。
- 当前算法会把这些"半露"的卡按"bbox 间隙 ≤ 15px 到 L1"收进 L2。问题在于一个 L1 的正下邻居 (= 真 L2) 和 正左/正右邻居 (= 同 L1 层, 但 YOLO 重复检出了它的错位幽灵) 无法区分, 二者间隙都 ≤ 15px。
- **算错体现**: `+深解 XX 凑 2 20`、`+邻 XX 消 3 100` 等 bonus 里 "邻居" 其实未必压在本 L1 下面, 导致本步的点击收益被高估。

### Case 2 — 对角方阵中心的多层叠加

[raw/test_021/step_050.png](../raw/test_021/step_050.png)

- 方阵形状是菱形, 中心 3x3 区域叠 4–5 层。边缘 1 圈全部 L1, 往内每圈 +1 层。
- 现算法判 L1 =方阵外围 + 抽卡区 = ~ 30+ 张是正常的, 但中心那些 "只露出图标上半, 下半被上层压着" 的卡会全部被打成 L2, 不管它真实深度是 L2 还是 L5。
- **算错体现**: 用 `neighbor_unlock_bonus` 时, 会把中心一圈 L2 (真实 L4) 全加 `+邻 xxx 凑 2 40`。即使我现在点掉这张 L1, 要到那张 L4 还得再挖 3 层, 但 bonus 照加。

### Case 3 — 残局稀疏排布, L2/L3 误算成 L1

[raw/test_024/step_080.png](../raw/test_024/step_080.png)

- 残局下, 方阵解成几个 2x2 小簇 + 孤卡。
- 现算法: HSV 白卡阈值对"被盖下半但上半露出 2/3"的卡偶尔会通过 (因为 S 很低 V 很高的像素够多, 连通域面积过阈值), 误判成 L1, 然后 strategy 把它塞进 `tower_clickable` 列表。
- **算错体现**: 这类"伪 L1"实际不可点 (下面会查 `is_clickable`, 会被判不可点), 所以 `tower_clickable` 拿到 bbox 但 strategy 层次分布 打印可能出现 `[!] L1 但不可点` (见 strategy.py:547)。

### Case 4 — 两卡严密相邻, L2 间隙判定翻车

[raw/test_025/step_020.png](../raw/test_025/step_020.png)

- 有 2 张 L1 卡之间距离恰好 13px (小于 `L2_ADJ_GAP=15`), 位于方阵边缘。两张 L1 中间夹的那张 YOLO 幽灵 (实际下层同名重复检出) bbox 几乎与两张 L1 重叠, 间隙 ≈ 0。
- 现算法: 幽灵按"间隙 ≤ 15px"+ 不是 L1 → 标 L2, 进 `neighbor_unlock_bonus` 或 `prospect_bonus`。
- **算错体现**: 幽灵根本不存在, 纯 YOLO 重复框。它会把本 L1 的 neighbor 评分翻倍。

### Case 5 — 方阵外围一排"单层"卡被误算成 L2

[raw/test_022/step_050.png](../raw/test_022/step_050.png)

- 方阵外围一圈 L1 卡, 再往外还有 2 张独立的"塔顶平放卡"(孤立单层)。这 2 张塔顶卡 bbox 底边距离方阵外围 ~ 12–14px (因为灰色塔身边和外围 L1 的厚度带接近)。
- 现算法: 按间隙 ≤ 15 → 塔顶卡被收进 L2 集合。
- **算错体现**: 它们其实是 L1 (HSV 可能没通过是因为塔顶平放卡饱和度略高, 或 YOLO bbox 略大超出白卡连通域 50% 覆盖), 但 `tower_clickable` 过滤要求 `layer == "L1"`, 所以它们被踢出候选池 — **一张实际可点的卡被永久排除**, 等于白送策略分。

### Case 6 (补充) — 稀疏 L1 数 (test_026 L1=5 ~ L1=14)

看 `_play.log` test_026: #040 `board=66 L1=20`, #185 `board=12 L1=5`, #189 `board=0 L1=0`。`L1 / board` 比值一直维持 25–40%, 说明算法在大牌面下也只能识别 1/3 左右的 L1, 其余全挤进 L2/L3 笼统桶 — 无法对"真 L2 的 bonus"和"真 L5 的 bonus"差别对待。

---

## 2. 候选方案

> 三个方案按"增量成本从小到大 / 鲁棒性从弱到强"排列。推荐优先落 **方案 A**, 如果 A 不够准再叠 **方案 B**, **方案 C** 作为最终杀手锏。

### 方案 A — 遮挡 DAG + 拓扑层数 (首推)

**核心思路 (一句话)**: 用 YOLO/HSV bbox 建"上卡 → 下卡"的有向图, 拓扑排序后 `layer = 拓扑深度 + 1`, L1 = 图里无入边的节点 (没被任何卡压住)。

**所需数据**:
- `board_hits` (YOLO 全部 bbox, 不预先按 HSV 过滤 L1), 每张带 `bbox, center, conf`。
- 常量: `X_OVERLAP_RATIO = 0.50`, `Y_STACK_MIN_OFFSET = 15`, `FULL_CARD_HEIGHT = 85` (strategy.py 已定义)。
- **不依赖** 模板匹配/Canny/阴影 — 最轻量。

**伪代码**:

```python
def build_stack_dag(hits):
    # node = hit index; edge U->D 表示 U 压在 D 上面
    G_out = {i: [] for i in range(len(hits))}   # 每个 U 的下层列表
    G_in  = {i: [] for i in range(len(hits))}   # 每个 D 的上层列表
    for u in range(len(hits)):
        for d in range(len(hits)):
            if u == d: continue
            if _x_overlap_ratio(hits[u]["bbox"], hits[d]["bbox"]) < X_OVERLAP_RATIO:
                continue
            ux0, uy0, _, _ = hits[u]["bbox"]
            dx0, dy0, _, _ = hits[d]["bbox"]
            # u 压 d: u 的 y0 比 d 小 Y_STACK_MIN_OFFSET 以上,
            # 但又不至于差出整个卡高 (避免 L1 跨 2 层指到 L3)
            if uy0 + Y_STACK_MIN_OFFSET <= dy0 <= uy0 + FULL_CARD_HEIGHT:
                G_out[u].append(d)
                G_in[d].append(u)
    return G_out, G_in

def layer_by_dag(hits):
    G_out, G_in = build_stack_dag(hits)
    layer = [None] * len(hits)
    # 拓扑: 从 L1 (无入边) 向下 BFS, 每张 d 的层 = max(上层 u.layer) + 1
    from collections import deque
    queue = deque()
    for i in range(len(hits)):
        if not G_in[i]:
            layer[i] = 1
            queue.append(i)
    while queue:
        u = queue.popleft()
        for d in G_out[u]:
            cand = layer[u] + 1
            if layer[d] is None or cand > layer[d]:
                layer[d] = cand
                queue.append(d)
    for i, h in enumerate(hits):
        h["layer"] = f"L{layer[i] or 1}"
    return hits
```

**可靠性分析**:
- **稳的场景**:
  - 方阵成形期 / 满方阵 — 遮挡关系清晰, DAG 无歧义。
  - 残局小簇 — 每簇独立成一个子图, 不互相干扰。
- **可能挂的场景**:
  - **YOLO 重复检出幽灵**: 同一张 L2 被误识成两张 (正确那张 + 偏移 15px 的幽灵), 这两个 bbox 互相 "x 重叠 > 0.5, y0 差 > 15" 就会变成"L2 压 L2 幽灵" → 幽灵被打成 L3。
    - 缓解: 入 DAG 前先跑一次 **YOLO NMS 去重** (按 `_pos_key(bucket=10)` 或 IoU > 0.6 合并)。
  - **被完全盖住的卡**: YOLO 看不到 → DAG 里没节点 → 漏层。这种情况下"下层"根本没在候选里也不影响策略 — 点不到的卡不需要层标签。
  - **两张真正同层卡被错连边**: 如左右相邻同层, 因 bbox 估计噪声 y0 差恰好 18, 会误当成"左压右"。
    - 缓解: 加一个"同层排除"规则: 如果 `|dx_center| > 0.8 * card_width`, 且 `dy_center < 0.3 * card_height`, 判为同层, 不连边。

**计算量**:
- O(N²), N = 每帧 board_hits 数量 ≤ 80。最坏 6400 对比较, 每对就几次算术 → < 1ms。
- 拓扑 BFS 忽略不计。
- **总计 ~ 1ms**, 远低于 YOLO 推理 (~ 270ms)。

**对接点**:
- `strategy.recommend` 里 `annotate_layers(board_hits, l1_bboxes=l1_bboxes)` 改成 `layer_by_dag(board_hits)`。`l1_bboxes` 不再必须。
- `tower_clickable = [h for h in board_hits if h.get("layer") == "L1"]` — 保持不变, 新算法仍然产出 `"L1"` 字符串。
- `LAYER_PEN_NEW` 表需要补 `L4/L5`: 增加 `"L4": 160, "L5": 320` (线性/指数加深)。
- `neighbor_unlock_bonus`: 现在按 `(dx, dy) <= 15` 挑邻居, 改成按 **DAG 出边** 直接找"我下面压着的 L2+"。更准且代码更短。

**落地成本**: 2–3 小时 (含单测)。

---

### 方案 B — 阴影穿透 + 模板方向匹配 (高准, 中成本)

**核心思路 (一句话)**: 对每张 L1 卡, 往下方沿 y 做像素扫描, 遇到阴影边 / 彩色像素就停 — 距离近表示被压; 同时用 `templates/{name}_上.png`(只保留上半) 匹配"半露"的卡, 找出 YOLO 漏掉的下层。

**所需数据**:
- `find_tile_bboxes` 给的 HSV L1 连通域 (= `l1_bboxes`)。
- **方向模板**: `templates/*_上.png / *_左.png / *_右.png / *_下.png` 已经存在, 表示"只露某个半边"的卡。
- 原图 HSV 通道 (S/V), 用来判阴影。
- 小卡 bbox 白色边框 ≈ 8–12px 可用作"下卡顶边"特征。

**伪代码**:

```python
def precise_layer_hybrid(hits, l1_bboxes, img_rgb):
    # 步 1: L1 标注 — 基本沿用 _match_l1_bbox
    for h in hits:
        if _match_l1_bbox(h["bbox"], l1_bboxes):
            h["layer"] = "L1"

    # 步 2: 对每张非 L1 hit, 跑方向模板匹配确定它被压的方向
    # 半露模板: 只露出 "_上" = 上半, "_左上" = 左上 1/4, "_缺右下" = 右下角被盖 3/4
    for h in hits:
        if h.get("layer") == "L1": continue
        crop = img_rgb[h.bbox ...]
        # 先找最像的方向 ("露出多少")
        scores = match_direction_templates(crop, h["name"])  # dict {"上": 0.82, "右上":0.79, ...}
        best_dir, best_s = max(scores.items(), key=lambda x: x[1])
        if best_s < 0.5:
            h["layer"] = "L?"   # 模板判不了, 留给 DAG 兜底
        else:
            h["exposed_dir"] = best_dir   # 这张"露出的方向"

    # 步 3: 遮挡穿透 — 对每张 L1, 沿 y+ 扫它的下方
    # 如果 L1 下面 (y+85~y+130) 就撞到另一张彩色像素 → 有 L2; 撞到阴影沟 → 没 L2
    for l1 in l1_hits:
        y_probe = l1.bbox.y1 + 5
        has_layer_below = hsv_peek(img_rgb, l1.bbox.x0, l1.bbox.x1, y_probe, ...)
        if has_layer_below: l1["has_direct_l2_below"] = True

    # 步 4: 合并 — 从方向 + 下方探测反推每张卡层级
    # 具体层数用方案 A 的 DAG 补; 方向模板用来加置信度 / 去幽灵
    ...
```

**可靠性分析**:
- **稳的场景**:
  - 方向模板匹配对"只露上半"、"只露左上角"这种半掩的 L2 判定非常准 — 已知 76x85 尺寸, 模板 NCC > 0.7 基本都命中。
  - 阴影穿透能识别"L1 的下方真的有卡" vs "L1 的下方是背景"。后者在残局常见, 遮挡 DAG 无法直接告诉你"下面是否空", 得靠图像。
- **可能挂的场景**:
  - 方向模板目前 16 类 x 8 方向 = 128 个, 加上 `_缺 XX` 变体总共 200+。`matchTemplate` 跑每张卡全部 200 个要 50ms+, **不能直接全扫**。缓解: 只对 YOLO 已分类 name 的 "_上 / _左上 / _右上 / _左 / _右" 5 个方向 NCC = 5 次, < 2ms。
  - 阴影颜色在不同背景下会变, 阈值需调 (可以按 L1 周围背景像素做 delta)。
  - 消失动画期间 (消 3 时的缩小 / 淡出) 模板不匹配 → layer 置 `L?`, 本帧跳过。

**计算量**:
- 方向模板 NCC: 每张卡 5 次, N=80 卡 → 400 次 matchTemplate, 每次 ~ 20us = 8ms。
- 阴影探测: L1 数 x 每张 ~ 20 个像素采样 = 忽略。
- **总计 ~ 10ms**, 仍然在预算内 (YOLO 已经 270ms)。

**对接点**:
- 新增 `strategy.precise_layer_hybrid(hits, l1_bboxes, img_rgb)`, 替换 `annotate_layers`。
- 给 hit 加 `layer`, `exposed_dir` 两个字段; exposed_dir 可被 `neighbor_unlock_bonus` 借用来判断 "这张 L2 是从哪边露的 → 点掉哪张 L1 会暴露它"。
- 其他 score_candidate 调用点无需改。

**落地成本**: 4–6 小时 (含方向模板加载, NCC 脚手架, 阴影阈值调试)。

---

### 方案 C — 连通域合并 + 概率图分层 (研究级, 高成本)

**核心思路 (一句话)**: 在整个 board crop 上跑"白色连通域 (L1) + 灰-黄阴影连通域 (L2+)", 把 HSV S-V 平面按饱和度分桶, 每桶一个连通域层; 用桶编号做初值, 再用 YOLO bbox 细化到单张卡。

**所需数据**:
- HSV 图, 对 V 通道分多级阈值 (V>220, 180<V<220, 150<V<180, ...), 每级一个 mask。
- 每级 mask → `connectedComponentsWithStats` → 连通域, 按"尺寸接近 76x85"过滤。
- YOLO hits 逐张 查它 center 落在哪一级的连通域里 → 赋层。

**伪代码**:

```python
def layer_by_brightness_tier(hits, img_rgb):
    hsv = cv2.cvtColor(img_rgb, cv2.COLOR_RGB2HSV)
    V = hsv[:, :, 2]
    tiers = [
        ("L1", V > 220),
        ("L2", (V > 185) & (V <= 220)),
        ("L3", (V > 155) & (V <= 185)),
        ("L4", (V > 125) & (V <= 155)),
    ]
    # 每层跑连通域, 记每张连通域的 bbox 和 tier
    tier_boxes = []
    for name, mask in tiers:
        # 单独跑连通域, 尺寸过滤
        boxes = extract_card_size_components(mask)
        for b in boxes: tier_boxes.append((name, b))

    # 给每张 hit 找所属 tier: 它 bbox 中心落在哪个 tier 的连通域里
    for h in hits:
        cx, cy = h["center"]
        best = ("L?", -1)
        for name, b in tier_boxes:
            if b.contains(cx, cy) and b.area > best[1]:
                best = (name, b.area)
        h["layer"] = best[0]
    return hits
```

**可靠性分析**:
- **稳的场景**:
  - 亮度分层在游戏中实测是存在的 — 每盖一层, 下层卡顶亮度 V 下降 ~ 20–30。经过校准可能 3–4 级可靠。
- **可能挂的场景**:
  - 卡面本身颜色差异大 — 白花椰菜 V 高, 篝火 V 低, 无法直接按 V 分层。必须先除掉卡内图标像素只看 **白边框** 的 V。
  - 不同卡型 (白菜高亮, 树桩深绿) 会跨 tier 搞乱。
  - 需要先校准阈值 (每局不同光线? 截屏差异?), 准入成本高。

**计算量**:
- 4 个 tier, 每个跑 connectedComponentsWithStats 256x716 (board crop), ~ 5ms。
- 匹配 N=80 个 hit → 一次遍历 = 1ms。
- **总计 ~ 25ms**。

**对接点**:
- 同方案 A, 但只替换 `annotate_layers` 函数体。
- 可能需要新的"白边提取"辅助 (类似 match_tile.find_tile_bboxes 但对所有亮度级)。

**落地成本**: 6–10 小时 (阈值标定是大头)。

---

## 3. 推荐实现顺序

**先做方案 A (遮挡 DAG), 原因**:

1. 代码量最小 (< 80 行), 调试成本最低。
2. 不引入新模板 / 新图像处理管线 — 只基于 YOLO bbox, 纯几何逻辑, 不受光照 / 截屏差异影响。
3. 直接解决 Case 2/6: 能区分 L3/L4/L5 (只要 YOLO 检出了下层卡), 立刻给 `LAYER_PEN_NEW`/`neighbor_unlock_bonus` 提供更细的信号。
4. Case 1/4/5 (YOLO 幽灵 / 方阵外围塔顶单卡) 需要配合 NMS 预处理, 但改动很小 (加一个 IoU > 0.6 合并循环)。

**做完 A 观察 10 局后, 如果仍有"露头方向不明"导致的错判, 再叠方案 B 的方向模板 + 阴影探测** (只用于"关键候选卡"的 tie-break, 不是全员跑, 算力无压力)。

方案 C 暂不做 — 调阈值成本高, 收益不明确。

### 30–60 min 落地 checklist (明天早上 30 分钟可以做到)

- [ ] **步 1 (5 min)**: 在 `strategy.py` 里新建 `layer_by_dag(hits)` 函数, 完成 `build_stack_dag` + 拓扑 BFS。复用现成 `_x_overlap_ratio`, 参数 `X_OVERLAP_RATIO=0.50`, `Y_STACK_MIN_OFFSET=15`, `FULL_CARD_HEIGHT=85`。
- [ ] **步 2 (5 min)**: 加 YOLO hit 去重 (`nms_hits`): 按 `_pos_key(bucket=10)` 或 IoU>0.6 合并, 保留 conf 最高那张。放在 `SheepDetector.detect` 返回前, 或 `annotate_layers` 入口。
- [ ] **步 3 (10 min)**: 加同层排除规则 — `if |dy0| < 10 and |dx_center| > 0.8*card_w: continue`。防止横向邻居被错连边。
- [ ] **步 4 (5 min)**: 把 `recommend()` 里 `annotate_layers(...)` 改成 `layer_by_dag(...)` (保留旧函数不删, 并列存在, 用 env var / flag 切换方便回退)。
- [ ] **步 5 (10 min)**: 在 `LAYER_PEN_NEW` 加 `"L4": 160, "L5": 320, "L6+": 500`。
- [ ] **步 6 (10 min)**: 对 5 张失败用例 (见 §1) 跑一次 `python strategy.py`, 打印 `层分布` 和 `[!] 非 L1 但可点`。用新算法看看 L3/L4/L5 是否出现, 值是否合理。
- [ ] **步 7 (5 min)**: 把旧的 `neighbor_unlock_bonus` 里"按 bbox 间隙挑邻居"改成"按 DAG 出边挑 direct children"。如果想保守, 先保留旧 bonus 作为备份, 新 bonus 叠加, 观察得分曲线后再删旧。
- [ ] **步 8 (10 min, 可选)**: 跑 `_batch_view.py` 或 `_replay_test011.py` 对 `test_026` 的 200 步做回放, 统计每步 layer 分布 → 对比跟 `_play.log` 里 `L1=Y` 的差异, 确认没漏 L1。

---

## 4. 兼容性 check — 现有 layer 使用点

用 `grep layer strategy.py` 得到的所有读点:

| # | 位置 | 用途 | 换方案 A 后合法? | 备注 |
|---|---|---|---|---|
| 1 | `annotate_layers` 98-143 | 被替换 | — | 保留为旧函数 |
| 2 | `neighbor_unlock_bonus` 195 `h.get("layer") == "L1"` | 排除 L1 邻居 (只看 L2+) | **合法** | DAG 产出 "L1" 字符串兼容 |
| 3 | `score_candidate` 333 `hit.get("layer", "L1")` + `LAYER_PEN_NEW.get(layer, 0)` | 新开 tower 的层深惩罚 | **合法**, 但需补表 | 加 L4/L5/L6+ 键, 否则 `get(., 0)` 会静默忽略 |
| 4 | `recommend` 387 `if board_hits and "layer" not in board_hits[0]` | 懒赋 layer | **合法** | 新函数也写 `h["layer"]` |
| 5 | `recommend` 404 `h.get("layer") == "L1"` | `tower_clickable` 过滤 | **合法** | — |
| 6 | `lookahead_max_slot` 443 备注 "layer 字段保持不变" | 前瞻时不重算 | **合法** | 无改动 |
| 7 | `strategy.py:536/537/541/545/546/552` (main 调试打印) | 层分布统计 | **合法** | 可选: 加 L4/L5 的计数列 |

**需要同步改的地方**:

- `LAYER_PEN_NEW` 必须补 L4/L5 键 (步 5)。
- `neighbor_unlock_bonus` 内部逻辑要跟 DAG 对齐 — 现在是"bbox 间隙挑邻居", 换成"DAG 的 direct children 或 children-of-children (2 层内)"更合理 (步 7)。
- 失败阈值 `SLOT_PEN_OVERFLOW = 1000` 和其他 pen 值不涉及 layer, 不动。
- `lookahead_max_slot` 里"layer 字段保持不变"这条注释可改写为"DAG 在每步模拟后不重算 (成本太高); 删除那张卡后其 children 自动提为 L_k-1 也不重算 — 近似"。

**风险点**:
- 新 DAG 可能给出 `L1` 数量 **显著少于** 旧 HSV 算法 — 因为 HSV 对"几乎全露"的 L2 也会通过, DAG 不会。→ `tower_clickable` 变少, 策略更保守。建议在切换后对比一次 `L1/board` 比例变化 (旧 ~ 30%, 新 ?)。
- 如果 DAG 新 L1 < 旧 L1 且差 > 30% 才需要担心, 否则是"算法变准"的正常表现。

---

## 5. 小结

- 方案 A (遮挡 DAG) 是首选: **低成本、高准确、代码轻**, 30 min 可切上, 同时解决 L3/L4 区分 + 幽灵去重 (配合 NMS)。
- 方案 B (方向模板 + 阴影探测) 作为 A 之上的精修, 只在 A 之后发现"候选打分仍抖"时再上。
- 方案 C 暂时不推荐, 阈值标定投入产出比低。

兼容性所有调用点均能平滑过渡, 只需补 `LAYER_PEN_NEW` 表 + 可选重写 `neighbor_unlock_bonus`。

---

generated_at: 2026-04-22
