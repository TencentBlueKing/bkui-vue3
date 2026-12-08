# Magicbox 项目级换肤机制说明（AI Agent 执行指南）

> 目标：在**不改官方 Magicbox / bkui-vue3 组件库配置**的前提下，让 AI Agent 按固定逻辑完整、快速地完成项目级换肤。  
> 依据：蓝鲸组件库变量两层结构（基础变量 → 场景变量）。  
> 适用范围：Figma 项目 Assets 库 + 前端 CSS 变量覆盖；官方库只读。

## 0. 项目级换肤落点

- **换肤源**：项目 Assets 组件库；改色、改圆角映射都在这里完成。
- **交付稿**：业务稿直接绑定 Assets 已发布变量；**禁用／迁完即清**页面内变量表，禁止再自建交付页色板。
- **官方 Magicbox**：只读引用（尤其圆角官方七档）；不改官方库配置。
- **Publish / 推代码**：等产品负责人点头。

---

## 0.1 硬约束（先读再动手）

1. **不改官方库**：不增删改 ★ BK Magicbox / bkui-vue3 官方变量、组件定义、mode；不把项目 mode 加进官方 Design Mode。
2. **两层结构必须保留**：公共基础变量 → 组件场景变量；禁止「色值相同就删场景层、组件直接绑基础色」。
3. **项目库不复制 Brand 态场景**：不要在 Assets 再建 `Brand-默认`／`Brand-Hover`／`Brand-Active` 一类 1:1 别名。官方组件已在实例态上绑基础档（常规→`Brand/2`、hover→`Brand/3`、active→`Brand/1`）；换肤只改 Assets 基础色值即可跟随。仅当官方表达不了、确有「项目职责色／特例态」时才新增项目场景。
4. **颜色与圆角策略不同，禁止混用**（见 §2 / §3）。
5. **同值 ≠ 同职责**：例如 Text/3 与 Text/分组、Warn 与 Danger，不得因 hex 接近而合并。
6. **对比度**：文本配色按实际渲染色算 WCAG；不得凭感觉调灰阶。小字 ≥ 4.5:1，大字 ≥ 3:1；已拍板的 hover 临时态可例外。
7. **提交 / 推送 / 发布**：Figma 发布、git push、开 PR 须产品负责人明确点头；本指南只覆盖「填表 → 写变量 → 导出映射 → 前端覆盖」。

---

## 1. 当前配置结构

### 1.1 颜色（两层）

| 层 | Figma 集合角色 | 典型命名 | 职责 |
| --- | --- | --- | --- |
| **基础层** | color / 色板 | `Brand/1`…`Brand/7`、`Neutral/0`…、`Text/1`…、`Warn/2`、`Success/2`、`Danger/2` 等 | 只存色值（或项目 mode 下的本地差值） |
| **场景层** | Design Mode / 场景 | 按钮默认底、Tag 背景、链接色、导航顶栏等 | **引用**基础变量，组件实例绑定场景变量 |

前端对应关系（示意，以 `packages/styles/src/themes/themes.less` 为准）：

- 基础：`--bk-color-base-brand-2`、`--bk-color-base-neutral-5` …（`Text/1`…`Text/4` 复用 `--bk-color-base-neutral-1`…`--bk-color-base-neutral-4`，前端无 `--bk-color-base-text-*`；`Neutral/0` 为黑 `--bk-color-base-black`，`Neutral/10` 为白 `--bk-color-base-neutral-10`）
- 场景：`--bk-primary-color`、`--bk-text-color-secondary`、`--bk-select-color-option-bg-selected` …（经场景入口消费基础色）

原则：**组件只认场景变量；场景变量只认基础变量名（alias），不在场景上写死 hex。**

### 1.2 圆角（基础七档 + 场景引用）

官方基础七档（值固定，换肤时**原则上不改这些数字**）：

| 档名 | 值 |
| --- | ---: |
| none | 0 |
| s | 2 |
| m | 4 |
| l | 6 |
| xl | 8 |
| xxl | 12 |
| full | 999 |

场景变量项目换肤示例（引用档名，不写死 px；官方默认兼容值见 `docs/radius-mode.md`）：

| 场景变量 | 项目示例引用 | 生效值 | 用途 |
| --- | --- | ---: | --- |
| `--bk-radius-control` | l | 6 | 按钮、输入、选择等控件（官方默认 `s` / `2px`） |
| `--bk-radius-expanded` | l | 6 | 仅用于默认 `4px` 的展开态：Tab 卡片及已拍板的 DatePicker 日格 / TimePicker 选中条（官方默认 `m` / `4px`）；下拉弹出面板不绑此项 |
| `--bk-radius-tag` / `--bk-radius-capsule` / `--bk-radius-checkbox` | m | 4 | 标签、胶囊、复选类（官方默认 `s` / `2px`） |
| `--bk-radius-container` | xl | 8 | 卡片、对话框及 Select / Dropdown / Table 过滤 / TagInput 等下拉弹出容器（官方默认 `s` / `2px`） |

**禁止**整包套用官方 `.bk-radius-new`（会把控件和容器都指到同一档，卡片拿不到独立圆角）。  
**禁止**在场景变量上写死 `8` 之类字面量（除非 §3.2 的项目级特例）。

### 1.3 项目侧落地形态（推荐）

```
项目 Assets 组件库（换肤唯一源）
├── 集合：项目色板（Brand／Neutral／Text…）+ 官方表达不了的场景补缺 + 圆角场景引用
│     （不建 Brand-默认／Hover／Active 态别名）
│     mode：项目名（如 Project-Light）
│     官方七档圆角：别名引用 Magicbox，不改数字
└── Publish 后供业务稿消费

业务交付稿
├── 直接绑定 Assets 已发布变量
└── 禁用／不建页面内换肤变量表；旧表迁完即清

前端
└── 项目根选择器（如 html.project-root / #app.project-root + 弹层根）
      └── 覆盖基础 CSS 变量色值 + 覆盖场景圆角「引用哪一档」
      └── 映射与 Assets 同名，不认交付页局部变量表
```

---

## 2. 配色换肤策略

### 2.1 优先路径（一键换色）

1. 在项目变量集合中，用**官方结构同名**建本地 COLOR（或项目 mode 下改值）。
2. 只替换**基础层**色值（Brand / Neutral / Text / Warn / Success / Danger …）。
3. **不改**场景变量定义、**不改**场景→基础的引用关系、**不改**官方组件。
4. 所有仍 alias 到这些基础名的场景变量与组件实例，随基础值一键换色。

官方关系示例（保持不变）：

- 主按钮默认 → Brand/2；hover → Brand/3；active → Brand/1（交付稿实例直接绑 Assets 这三档基础色，**不要**再套 `Brand-默认／Hover／Active`）
- 链接、强调文字等同理按官方场景表映射；项目库只补官方表达不了的职责色
- **不要**把 hover 场景改指 Brand/1；**不要**在场景变量上写死 hex；**不要**在项目 Assets 复制 Brand 态场景别名

前端：在项目根节点覆盖同名 CSS 基础变量即可，例如：

```css
html.project-root,
#app.project-root {
  --bk-color-base-brand-1: #2F6AAD;
  --bk-color-base-brand-2: #317ABA;
  --bk-color-base-brand-3: 项目 Brand/3 色值;
  /* …其余基础色 */
}
/* 弹层若 teleport 到 body，根 class 也要挂上或单独覆盖 */
```

### 2.2 特殊路径（项目级颜色变量）

仅当下列情况出现时，才新增**项目补缺**变量，并绑到具体场景 / 组件：

- 官方色板无对应职责（如顶栏固定底、导航图标井、Mask 遮罩透明度）
- 必须与某官方档分立（如 Text/分组 ≠ Text/3）
- 交付稿大量绑定且无法安全并入官方结构名

规则：

- 命名带项目前缀或明确分组（如 `PROJECT补缺/Topbar-Fixed`）
- 场景或实例绑定项目变量；**仍不改官方组件主组件**
- 能进「官方结构名本地差值」的，优先走 §2.1，不要塞进补缺

### 2.3 Figma 与官方组件实例的现实限制

官方 Design Mode 通常只有 BK-Light / BK-Dark，**无法在官方集合上挂项目 mode**（本机制明确不做这件事）。

因此：

- **全局一键换色**主要靠：前端 CSS 覆盖基础变量 + 设计侧项目色板文档化。
- 设计稿里若官方组件实例仍解析到官方库色：在**交付稿实例**上按状态改绑到 **Assets 同名基础／场景变量**（如 hover → Assets Brand/3），**不要写死 hex，不要改官方主组件，不要在交付页自建色板**。

---

## 3. 圆角换肤策略

### 3.1 优先路径（改引用，不改七档值）

1. 官方基础七档数值保持 0 / 2 / 4 / 6 / 8 / 12 / 999。
2. 只改场景变量**引用哪一档**（control→l、tag→m、container→xl 等，按项目表填写）。
3. 组件实例跟随场景引用换圆角。

### 3.2 特殊路径（项目级圆角变量）

仅当某一组件必须脱离场景档、且不能通过改引用解决时，才建项目级圆角变量并绑到该组件。

### 3.3 致命坑：同名档两套值

项目历史稿里常残留「旧档」：`s/m/l/xl = 4/6/10/12`，与官方七档**同名不同值**。

落地时必须：

| 动作 | 要求 |
| --- | --- |
| 拆开命名 | 文档与集合中明确「官方七档」vs「项目旧档」 |
| 场景引用 | 只指向官方七档的 l/m/xl… |
| 禁止 | 把旧档直接改写成官方值（会带偏仍依赖 10/12 的帧） |
| 禁止 | 场景写死 px；禁止整包 `.bk-radius-new` |

---

## 4. 换肤映射表模板（供 AI 填写）

复制下面表格填写；填完即可驱动 Figma 写入与前端导出。

### 4.1 元信息

| 字段 | 填写 |
| --- | --- |
| 项目名 | |
| 项目 mode 名 | （如 Project-Light） |
| Figma 项目文件 | URL / fileKey |
| 项目变量集合名 | |
| 官方对照文件 | ★ BK Magicbox `1TU5P1D8Kp48ecY1mFQ6GW` |
| 官方对照 mode | BK-Light（或指定） |
| 前端根选择器 | （如 `html.project-root, #app.project-root`） |
| 弹层根策略 | （class 跟随 / 单独覆盖） |
| bkui-vue 版本 | （如 3.0.11） |

### 4.2 颜色 · 基础层（优先一键换色）

| 官方结构名 | 官方 hex（对照） | 项目 hex | 是否写入项目集合 | WCAG 备注（对白/对常用底） | 前端 CSS 变量名 |
| --- | --- | --- | --- | --- | --- |
| Brand/1 | | | Y/N | | --bk-color-base-brand-1 |
| Brand/2 | | | | | --bk-color-base-brand-2 |
| Brand/3 | | | | | --bk-color-base-brand-3 |
| Brand/4 | | | | | --bk-color-base-brand-4 |
| Brand/6 | | | | | --bk-color-base-brand-6 |
| Brand/7 | | | | | --bk-color-base-brand-7 |
| Text/1 | | | | | --bk-color-base-neutral-1 |
| Text/2 | | | | | --bk-color-base-neutral-2 |
| Text/3 | | | | | --bk-color-base-neutral-3 |
| Text/4 | | | | | --bk-color-base-neutral-4 |
| Neutral/0 | | | | | --bk-color-base-black |
| Neutral/5 | | | | | --bk-color-base-neutral-5 |
| Neutral/6 | | | | | --bk-color-base-neutral-6 |
| Neutral/7 | | | | | --bk-color-base-neutral-7 |
| Neutral/8 | | | | | --bk-color-base-neutral-8 |
| Neutral/9 | | | | | --bk-color-base-neutral-9 |
| Neutral/10 | | | | | --bk-color-base-neutral-10 |
| Warn/2 | | | | | --bk-color-base-warn-2 |
| Warn/4 | | | | | --bk-color-base-warn-4 |
| Warn/7 | | | | | --bk-color-base-warn-7 |
| Success/2 | | | | | --bk-color-base-success-2 |
| Success/4 | | | | | --bk-color-base-success-4 |
| Success/7 | | | | | --bk-color-base-success-7 |
| Danger/2 | | | | | --bk-color-base-danger-2 |
| Danger/4 | | | | | --bk-color-base-danger-4 |
| Danger/7 | | | | | --bk-color-base-danger-7 |
| （按需续行） | | | | | |

填写规则：

- 与官方同 hex → 可继续 alias 官方，**不必**建本地差值（仍须在表里标注「同值 alias」）。
- 与官方不同 → 项目集合建**同名本地值**（非 alias）。
- 不要把 Brand/5、试色 mode、Note 标注色默认塞进交付源。

### 4.3 颜色 · 项目补缺（特殊）

| 项目变量名 | hex / 透明度 | 绑定场景或组件 | 为何不能用官方结构名 | 前端 CSS 变量名 |
| --- | --- | --- | --- | --- |
| | | | | |

### 4.4 圆角 · 场景引用（优先）

| 场景变量（Figma / CSS） | 引用官方七档 | 生效 px | 用途 | 是否已从旧档迁出 |
| --- | --- | ---: | --- | --- |
| control / --bk-radius-control | l | 6 | 控件 | |
| expanded / --bk-radius-expanded | l | 6 | 仅 Tab 卡片、已拍板 DatePicker 日格 / TimePicker 选中条（下拉容器走 container） | |
| tag / --bk-radius-tag | m | 4 | 标签 | |
| capsule / --bk-radius-capsule | m | 4 | 胶囊 | |
| checkbox / --bk-radius-checkbox | m | 4 | 复选框 | |
| container / --bk-radius-container | xl | 8 | 卡片、对话框、下拉弹出容器 | |

### 4.5 圆角 · 项目级特例

| 项目圆角变量 | 值 | 绑定组件 | 原因 |
| --- | ---: | --- | --- |
| | | | |

### 4.6 交付稿实例改绑清单（官方组件吃不到 Assets 时）

| 页面 / 节点 | 组件 | 状态 | 改绑到项目变量 | 禁止 |
| --- | --- | --- | --- | --- |
| | Button 主按钮 | hover | Brand/3（项目） | 写死 hex；改官方主组件 |

### 4.7 导出前端映射（AI 输出物）

产出一个 CSS（或 less/scss）片段 + 一张 JSON 对照表：

```json
{
  "project": "",
  "rootSelectors": [],
  "colorBase": { "Brand/2": { "css": "--bk-color-base-brand-2", "hex": "#317ABA" } },
  "colorProjectExtra": {},
  "radiusSceneRefs": { "--bk-radius-control": { "tier": "l", "px": 6 } },
  "instanceRebinds": []
}
```

---

## 5. Figma 换肤映射 · Agent 提示词 / 操作指引

将下列提示词交给 Figma Agent（须已加载 figma-use；只改项目文件；官方库只读）。

### 5.1 建表 / 填色板

```
任务：在指定项目 Figma 文件中，按《换肤映射表》写入项目换肤变量，不改官方 Magicbox。

输入：
- fileKey / 集合名 / mode 名
- 已填写的映射表（§4.2–§4.5）

步骤：
1. get_metadata / 列出本地变量集合；确认目标集合与 mode；禁止编辑官方库文件。
2. 颜色优先：对 §4.2 中「需写入」的官方结构名，在项目集合创建或更新为 local COLOR（非 alias）；hex 与表一致；保留分组路径（Brand/Text/Neutral/Warn/Success/Danger），只动叶子值。
3. 同值于官方的行：保持 alias 或跳过，并在结果里标注。
4. §4.3 项目补缺：新建到指定分组；不得覆盖 Text/分组 等已有职责。
5. 圆角：确认官方七档值未改；按 §4.4 把场景变量的值改为 alias 到官方七档对应变量；若存在项目旧档 s/m/l/xl，禁止改其数值，禁止场景指向旧档。
6. 不要发布；不要改主组件；Note/标注色不入库。
7. 输出：变更清单（名/id/kind/hex 或 alias 目标）+ 未改原因。
```

### 5.2 交付稿实例状态改绑（绑 Assets）

```
任务：仅在交付稿实例上，把仍落在官方色的状态改绑到 Assets 同名基础／场景变量；禁止写入页面内变量表。

输入：§4.6 清单；Assets 已发布变量 key／name 映射。

规则：
- 只改实例级绑定；不改官方主组件、不写死 hex、不在交付页自建色板。
- 主按钮：默认→Assets Brand/2，hover→Assets Brand/3，active→Assets Brand/1。
- 改完抽查解析值是否等于 Assets hex。
- 不发布（等产品负责人点头）。
```

### 5.3 导出前端换肤映射表

```
任务：从项目变量集合指定 mode 导出前端映射。

输出文件：
1) theme-overlay.css — 根选择器内的基础色与圆角场景覆盖
2) theme-map.json — §4.7 结构
3) REPORT.md — 与官方 BK-Light 的差值表、补缺表、圆角引用表、实例改绑表

校验：
- 每个项目 local COLOR 都有对应 CSS 变量名
- 圆角场景无字面量 px（特例除外）
- 无 Brand/5、无 Note、无试色 mode 混入交付源（除非表中显式声明）
```

---

## 6. Agent 自测清单

- [ ] 官方库文件无编辑记录  
- [ ] 基础色差值用官方结构名；补缺有独立理由  
- [ ] 场景变量无写死 hex；圆角场景无写死 px（特例除外）  
- [ ] 旧档与官方七档未混名混用  
- [ ] 未把官方新圆角 mode（`.bk-radius-new`）误当成项目换肤整包启用；项目换肤改场景引用档位，见 `docs/radius-mode.md`  
- [ ] 主按钮 / 链接状态链仍为 Brand/2 / 3 / 1（常规／hover／active）  
- [ ] 导出 CSS 根选择器覆盖弹层  
- [ ] WCAG 已按实色计算并记录  

---

## 7. 推荐落地顺序（Agent 工作流）

1. 填 §4 映射表（色差 + 圆角引用 + 补缺 + 实例改绑）。  
2. Figma：在 **Assets** 写项目基础色 → 改场景圆角引用 → Publish → 交付稿实例改绑 Assets；清掉页面内变量表。  
3. 导出 `theme-overlay.css` + `theme-map.json`。  
4. 前端：挂根 class，引入 overlay；目视 + 对比度抽查。  
5. 出 REPORT；**停住等负责人点头**再 Publish / push / PR。

