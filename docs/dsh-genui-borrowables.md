# dsh-genui-main 可借鉴项 & 本轮改进（2026-12-22）

参考仓库：`/Users/gww/Desktop/开发项目/共创项目/dsh-plugins/dsh-plugin-genui/dsh-genui-main`
(= `@changfenhuang/dsh-genui` 0.21.0，MIT，omdsh-dev/dsh-genui)

当前仓库：`dsh-plugin-genui-src`（`@liuxing7954/dsh-plugin-genui` 0.4.3，Apache-2.0，
port 自 `anh-chu/paseo-plugin-genui`）。

> 注：第一节的对比表是第一轮盘点时的快照（当时 88 个组件、client 1.4 MB）；后续进展看
> 第三、四、五节——当前 **94 个组件 / 185 个示例 / 194 项测试**，client 约 13.1 MB。

## 一、两个仓库的根本差别

| | 当前仓库 | dsh-genui-main |
| --- | --- | --- |
| 围栏 | ```` ```ui ````（JS 风格 DSL，表达式即状态依赖） | ```` ```dsh-ui ````（JSON 节点数组） |
| 状态 | 块级 `$state`，表达式派生态在浏览器重算 | 本地答案存储 + `id`/`group` + `submit` 聚合 |
| 交互 | `Send` / `Queue` / `Copy` / `OpenUrl` / `Set` | `action` 事件回传统一交给模型 |
| 规模 | 88 个组件、10 组 | 30+ 节点类型 + 重型引擎按需加载 |
| 包大小 | client + server 各一个 bundle（1.4MB 级） | 热点引擎（ECharts / Mermaid / 3D / KaTeX）拆分懒加载 |

结论：**协议不能直接互换**，但对方解决交互问题的“结构”可借：
选项与说明同一行、多选靠真正的复选状态、聚合提交、以及把“什么时候该出 UI”写成可枚举规则。

## 二、最值得借的（按价值排序）

1. **`choices` 的“整行即选项”**（对方 `src/client/blocks/choices.tsx`）
   - 一行同时放 label、hint、meta、recommended 徽标；整行可点。
   - `disabled + reason` 留在列表里，读者能看到为什么不能选。
   - `mode: multi` + `max` 上限；底部有“已选 N / 上限”状态。
   → 本轮已借进 **Checklist**（见第三节）。
2. **分组多选 + 聚合提交**（对方 `choices.group` / `submit.groups`，对应 #469）
   - 多选状态保存在本地，一次性提交所选标签数组。
   → 我们的 DSL 已有等价路径：`$picked = []` + `Checklist` 放在 `Form` 里；
   本轮补了指令规则、Top 示例、`formMessage` 测试。
3. **可枚举的“该出 UI”触发器**（对方 issue #454 的复盘）
   - 把“删掉它会不会更费劲”换成 if-then：
     步骤 → Steps；对比 → Table/Decision；多选总结 → Checklist + Form。
   → 本轮写入 `AGENT_INSTRUCTIONS` 的 Choosing / Process 段落。
4. **`hint` / `meta` / `recommended` / `disabled.reason` 的数据形状**
   → 已加到 `Checklist` 的 option 解析（`shared/logic/fieldLogic.ts`）。
5. **`when` 条件显隐**、**local-first 判题**、**状态持久化**、**同回合围栏自修**
   - 我们有 JS 条件表达式与 `usePersistedState`，但缺“评分后仍可修改”的显眼状态；
     自动修复只在 `turn/end` 后（`server.ts`），对方能在同一回合回喂诊断。
   → 列为后续，不本轮动。
6. **重组件**：ECharts、plot（公式滑块）、Mermaid、3D、二维码、KaTeX、
   `visual` 自包含 HTML、`compare` 前后对比、导出 HTML/JSON、Panel、模板中心。
   - 当前仓库已有 Chart / Diagram / `app` 围栏等轻量替代；
     重引擎会显著增大 bundle 与许可证面，暂不搬。

## 三、本轮落地（针对四个痛点）

| 痛点 | 落地 |
| --- | --- |
| 1. 选项说明一列、勾选另起一列 | `Checklist` 支持富选项：`{value, label, detail, meta, icon, recommended, disabled, reason}`；说明、meta、徽标与复选框在同一可点行内；`max`、已选计数、Clear、达到上限后剩余项禁用 |
| 2. 总结后多选做不了 | `AGENT_INSTRUCTIONS` 明确：总结后的多选用 `Checklist` + `Form/Button`，不要用只会单点发送的 `FollowUps`；新增 `gallery/Checklist-summary.ui` 示例；`formMessage` 测试保证多项一起发送 |
| 3. 过程仍是孤零零文字 | 指令新增 Process 规则：阶段 → Steps、计划 → Plan、状态 → Status/Progress、待勾 → Checklist；并加了“选项说明不要先写表格再列名单”的硬规则 |
| 4. paseo 与 DSH 协议差异 | 审计 DSH fence 协议：lang 小写、`streaming` 正常；修正 `Send` 的 prompt mode：`steer` 会打断当前回合，DSH 应使用 `queue`；修了中文路径下 `new URL(...).pathname` 测试失败 |

### 改动文件

- `client/components/inputs.tsx` — 重写 Checklist 渲染
- `shared/logic/fieldLogic.ts` — `checklistOptions` 解析
- `shared/logic/choose-logic.ts` — `boundedTogglePick`
- `shared/core/catalog.ts` — 签名 / 用法摘要
- `shared/core/form.ts` — Form 消息中的 Checklist 选项显示为可读 label
- `shared/instructions.ts` — 选择与过程规则 + 总结多选示例
- `gallery/Checklist-summary.ui` — 新示例
- `shared/logic/checklist.test.ts` — 新单测
- `src/dsh/client.tsx` — prompt mode `steer` → `queue`
- `src/dsh/dsh.test.ts` — `fileURLToPath` 修复中文路径下的测试
- `dist/*` — 重新构建的产物
- `docs/screenshots/` — DSH 真实界面截图示例与自测记录

## 四、第二轮：下一步可选已全部落地（2026-12-23）

- **同回合围栏诊断回喂** — 监听 DSH 在回合收尾前 `await` 的 `agent/turn-stopping` 边界：
  对本次 assistant 文本跑同一份 `repairRequest`，失败就 `agent.steer(message)`，模型在
  **同一回合**继续输出修正块；按 `session:turn:key` 去重、aborted / 子会话跳过；原
  `turn/end` followup 保留为跨回合兜底（`src/dsh/server.ts`）。
- **Checklist 必填 / 最少选 N 项 / 提交进度** — `Checklist` 新增 `min: N`、`required: true`，
  行内 footer 显示 `need N more`；`formProgress(form)` 计算 `Answered X / Y`、blockers，
  Form 显示进度条并在 blocker 清空前禁用提交（`shared/core/form.ts`、`client/components/inputs.tsx`）。
  新增 `gallery/Form-progress.ui`，并给 `Checklist-summary.ui` 加了 `min: 2`。
- **DSH `--dsw-alias-*` theme token** — `withDshTokens()` 读取
  `--dsw-alias-bg-base` / `bg-layer-1` / `card-fill` / `bg-layer-2` / `border-l2` /
  `label-primary` / `label-secondary` / `button-primary-fill` / `label-primary-foreground`；
  宿主没有 token 时退回 Paseo 调色板。状态文字色保留 Paseo 的高对比值（DSH 的
  success / warn primary 是图标强度色，白底小字对比度不够）。
- **`When(condition, children)` 条件 sugar** — `When($plan == "Pro", [Slider(...)])`，
  假值时候不渲染 children；新增 `gallery/When.ui`。
- **`Visual(html, title?, height?)` 卡内自包含 HTML** — 复用 ```app 的
  `allow-scripts` + 无网络 sandboxed iframe 挂载桥，可直接嵌在 Card 里并有独立标题/高度
  （`client/components/visual.tsx`）；新增 `gallery/Visual.ui`。

第二轮面板变化：组件 88 → **90**，画廊实例 178 → **181**，测试 178 → **181 全通过**。
第二轮文件：`src/client/compat/theme.ts`、`client/components/inputs.tsx`、
`client/components/layout.tsx`、`client/components/visual.tsx`、`client/render.tsx`、
`shared/core/catalog.ts`、`shared/core/form.ts`、`shared/core/markdown.ts`、
`shared/logic/fieldLogic.ts`、`shared/instructions.ts`、`src/dsh/server.ts`、
`gallery/{Form-progress,When,Visual,Checklist-summary}.ui`、`src/dsh/dsh.test.ts`。

第二轮时重组件（ECharts / Mermaid / 3D / KaTeX / 二维码 / Panel / 导出）尚留待单独一轮；
第三轮已落地前四项（见下），二维码 / Panel / 导出仍未做。

## 五、第三轮：重组件 ECharts / Mermaid / 3D / KaTeX（2026-12-23）

- **ECharts** — 新 `EChart(option, height?, title?)`。`sanitizeEChartOption()` 做递归预算
  （depth 10 / entries 3000 / array 1000 / string 4000），丢掉含 HTML、`on*=`、`javascript:`、
  `url()` 的字符串，并把所有 tooltip 强制为 `renderMode: "richText"`（ECharts 的默认 HTML
  tooltip 会写 innerHTML）。ECharts 6 动态 import，Canvas 渲染，ResizeObserver，卸载 dispose；
  默认 `Chart` 仍保留为轻量方案。
- **Mermaid** — 新 `Mermaid(code, title?)`。`normalizeMermaidSource()` 给漏写声明的 flowchart
  自动补 `flowchart TD`；Mermaid 13 动态 import，单 promise 队列串行 initialize/render
  （Mermaid 全局 config 不支持并发），`securityLevel: "strict"`、`suppressErrorRendering: true`、
  主题变量接当前 DSH 配色；SVG 渲染失败时显示错误和源码。
- **3D** — 新 `Scene3D(meshes, title?, height?, ambient?, background?)`。`readScene3D()` 只接受
  box / sphere / cone / cylinder / torus 五个基础体和有限数字；颜色只允许 hex / 命名色 / rgb()。
  three 0.188 动态 import；拖拽轨道、滚轮缩放、双击复位、ResizeObserver；渲染是事件驱动
  （静止时不跑 rAF），卸载时 dispose geometry / material / renderer。修了两值 `size`
  （torus / cone / cylinder 的 `[radius, tube|height]`）被回退成三值默认的 bug。
- **KaTeX** — 新 `Math(tex, display?)`，KaTeX 0.19 的 `renderToString`（`trust: false`、
  `throwOnError: true`），出错时显示错误 + 源码；`scripts/gen-katex-css.mjs` 把
  katex.min.css 与 20 个 WOFF2 字体内联到 `client/katex-css.generated.ts`（360 KB），
  `ensureKatexStyles()` 每文档只插一次。示例里 `$n` 的 Slider 会实时改公式。
- **接入口** — catalog 增四个组件，render.tsx 注册；AGENT_INSTRUCTIONS 说明重引擎 / 轻量
  Chart·Diagram 的取舍；`shared/core/markdown.ts` 的纯文本 fallback 增对应 case；新增
  `gallery/{EChart,Mermaid,Scene3D,Math}.ui`，每组件至少一个可编译示例。
- **新依赖**（devDependencies，已进 dist 与 pnpm-lock）：echarts 6.1.0（Apache-2.0）、
  mermaid 13.0.0（MIT）、three 0.188.0（MIT）、katex 0.19.1（MIT）、
  @types/three 0.188.0（MIT）。许可证摘要见 `THIRD_PARTY_NOTICES.md`。
- **规模与验证** — `dist/client.js` 1.4 MB → 约 12 MB（四个引擎同包，动态 import 只延迟
  模块执行，不拆文件），`dist/server.js` 仍 1.4 MB。组件 90 → 94，示例 181 → 185，
  测试 181 → 194（19 files）全通过，typecheck / build 通过；新增
  `shared/logic/heavy-renderers.test.ts` 12 用例。DSH 真实 UI 实测：ECharts canvas 正常、
  Mermaid 状态图正常、three scene 拖拽 + 滚轮正常、KaTeX 公式随 Slider 实时变化。

### 5.1 追加：Row / Grid 等高修复（同日）

反馈：三张 `Metric` 一排放置时，`note` 长短不同导致卡片高低不齐。根因：`Row` 外层虽然
`alignItems: stretch`，但只拉长了 cell wrapper；wrapper 仍是列向 flex，子组件根节点没有
`flex-grow`，高度仍是内容高度（例如 Row 示例 75 / 60 / 60 px）。

修复：`client/components/layout.tsx` 给 `Row` / `Grid` 的每个 cell wrapper 加
`display: grid; gridTemplateColumns: minmax(0, 1fr); alignItems: stretch`。cell 先被外层
flex row 拉到最高行高，再由单格 grid 拉长子组件。列宽 / wrap / minWidth 160 / compact
单列行为不变；`When` 返回多个 children 时仍会在单列里竖排。

审计：在 DSH 画廊逐组切换 10 个分组，用 DOM 测量所有 `Row` / `Grid` cell 的 wrapper 与子节点
高度。修复前 layout 组复现 2 处（Row 示例 75 / 60、Tabs 示例 75 / 60）；修复后无卡片级高度差。
唯一剩下的是 Icon 示例中 16px 图标 SVG 对 20px 文本行的自然差（不是卡片，也不应强拉）。
新增截图 `docs/screenshots/row-equal-height.png`。

### 5.1b 追加：整组布局审计与同类问题补齐（2026-12-24）

用户复报截图中的两张指标卡仍不等高。在 DSH Desktop 当前加载的 bundle 上用 `render_ui`
实测同一组数据：Row 内三张指标卡已等高（修复生效）；但覆盖全部 185 个画廊示例（1200 / 620
两档宽度）以及 4 指标 Row、3 项 Grid、5 项 Choice、3 项 OptionCards 的 DOM 审计又发现
几处**同类**问题：

- **Carousel**：外层横条虽把固定宽度的 slot 拉高，slot 里的卡片只有内容高度（首张 331px，
  其余 283px）；且 slot 缺 `flexShrink: 0`，窄屏下 320px 卡片被压成 131px 甚至 56px，
  横向滚动根本不触发。
- **Row / Grid 换行**：`flex: 1` 让换行后的最后一项独占整行（4 张指标变 3+1，最后一张
  被拉宽成整行）；Grid 的末尾行同样被拉满。各行高度也各管各的。
- **OptionCards**：4 张选项卡在 620px 卡内变 3+1（前三张 182px，最后一张 562px）；
  Choice 的多项分段控件在窄屏同样会末尾拉伸。
- **Gallery**：手动按 cols 切行，最后一行只有 1 项时被 `flex: 1` 拉满整行。
- **Board / Tabs**：横向滚动条里的固定宽列（230px）或标签缺 `flexShrink: 0`，会被
  flex 压扁而不是滚动（Board 四列在 620px 下从 230px 压到约 140px）。

修复：

- 新增 `shared/logic/layout.ts` 的 `balancedGridColumns(count, width, minCell, gap, maxColumns?)`
  与 `client/components/grid-layout.ts` 的 `useGridColumns`：按 `onLayout` 实测宽度算可放列数，
  若会留下「3+1」这类单个孤儿，则退一列（4 张→2×2，5 张→3+2）；2 列时允许 2+1。
  纯函数有 6 项单测。
- `Row` / `Grid` / `OptionCards` / `Choice` 改为真正的 CSS Grid（`repeat(cols, minmax(0,1fr))`
  + cell 内单格 grid 撑满 + `gridAutoRows: 1fr`）：同一组内跨行也等高、列宽一致、无孤儿拉伸。
  Row 的按钮组直通逻辑、Grid 的 1–4 列上限与 compact 单列保持原语义；Grid 请求列数大于
  子项数时不再生成空轨道。
- `Carousel` 每个 slot：`flexShrink: 0` + 单格 grid；`Board` 列、`Tabs` 标签加
  `flexShrink: 0`；`Gallery` 改为固定列 CSS Grid，末行不再拉满。
- 验证：`npm run typecheck` 通过；`npm test` 20 files / 200 tests 全通过；`npm run build`
  （client）通过。画廊 + 4 个回归 spec 的 DOM 审计：0 处不等高、0 处横向溢出；仅剩
  FollowUps / Swatches / Decision 等**内容自适应 chips** 的正常宽度差（不拉伸）。
  关键实测：Row4@620 → 2×2（275px，四张均 86px）；OptionCards@620 → 2×2（277px×169px）；
  Carousel@620 → 四个 320px slot 全高 238px 且可横滚；Grid3@620 → 两行均 137px。

### 5.2 说明与宣传素材（同日）

- `README.md` 与 `OVERVIEW.md` 同步到 94 组件 / 185 示例，补了重引擎、`When` / `Visual`、
  Checklist `min` / `required`、DSH 主题 token 与同回合修复的说明。
- 与用户确认后：**不做视频**，删除 `demo-prompts.md`；海报从 7 张扩成 **12 张全套**
  ——补回参考中标志性的 `02-before-after`、`03-interactive`（Slider/Decision）、
  `04-plan-queue`、`05-map-travel`（中文地图旅行）、`11-theme`（深色双主题），
  并保留本轮六张重点图（06 EChart / 07 Mermaid / 08 Scene3D / 09 Math /
  10 Checklist / 12 Gallery），统一重排为 01–12 与 `NN / 12` 页脚。
- `posters/` 沿用同系列 `dsh-plugin-genui/src/poster.css` 与参考页骨架；全部 1080×1440、
  3:4，截图来自 `docs/screenshots/` 的 DSH 真实界面。入口 `posters/README.md`、
  配文草稿 `posters/copywriting.md`，重新出图 `node posters/src/render.mjs`（headless Chrome）。

### 5.3 Mermaid 居中（07 海报反馈）

07 海报里的 `stateDiagram-v2` 贴在左边：Mermaid SVG 的 `max-width` 小于整行容器，
而 SVG 是行内元素，默认跟随 `text-align: left`。在 `client/components/heavy.tsx` 的
SVG 容器上加 `textAlign: "center"`（保留 `overflowX: "auto"`），图会按内容宽度居中，
超宽图仍可横向滚动。重新截 `docs/screenshots/mermaid-state-diagram.png`（960×610）并只重出
`posters/07-mermaid.png`。其它海报未动。

### 5.4 右上角「牛马集结」账号角标

用户确认在 12 张海报的右上角统一加「圆头像 + 牛马集结」，样式参考
`remotion-videos` 里的抖音主页截图：头像用 `public/brand/niuma-icon-1024.png`
（不是 `niuma-logo.png`），裁头部方图后由 CSS 裁圆，加 2px 青绿描边。
落盘 `posters/src/assets/niuma-avatar.png`（320×320）；共用 CSS 在 `poster.css`：
`top 41 / right 36`（与左侧 tag 同行）、36px 头像、14px/800 名称、深色主题换浅字。
12 张页面都插入同一 `.poster-brand` 结构并全部重渲染；不包含截图里的
「全球 AI 应用 · 十一月」副标。

### 5.5 小红书合规备用版（12-gallery）

用户反馈 `12-gallery` 含安装命令 / 包名 / slash 入口，发小红书会被判「违规引流」。
另写 `posters/src/pages/p12-gallery-xiaohongshu.html` 并出
`posters/12-gallery-xiaohongshu.png`（1080×1440，仍 `12 / 12`）：

- 去掉 `dsh plugin ... add ...`、`/genui-gallery`、`/genui-demo`、仓库署名与「DSH」字样；
- 改为 **10 个分组 + 组件数量** 总览（布局 9 / 内容 13 / 媒体 6 / 数据 17 / 输入 19 /
  小组件 4 / 项目 6 / 开发 9 / 管理 7 / 证据 4）+ 三条 takeaway + 功能 chips；
- 保留 94 / 185 / 194 指标卡、右上角「牛马集结」角标与 `12 / 12` 页码。

发小红书时第 12 张改用 `12-gallery-xiaohongshu.png`；原版留给其它平台。

### 5.6 Code / Snippet / Markdown 代码块语法高亮（2026-12-26）

用户反馈截图中带行号的代码块只有单色文字，希望增加高亮与颜色。新增：

- `shared/logic/highlight.ts`：零依赖的词法级高亮器，输出保留全部空白/换行的
  `SyntaxLine[]`（17 种 token：plain/comment/keyword/string/number/literal/function/type/
  property/tag/attribute/operator/punctuation/meta/variable/inserted/deleted）。支持 Go、
  TypeScript/JavaScript、Python、JSON/JSONC、YAML/TOML/INI、SQL、Shell/PowerShell、
  HTML/XML、CSS/SCSS/LESS、Rust、Java/Kotlin/Swift/C/C++/C#、PHP/Ruby/Lua 等及别名归一化；
  `plain/text/markdown` 保持纯文本换行；diff 按增删着色；超过 200k 字符回退纯文本。
- `client/components/syntax.tsx`：亮/暗双主题调色板（关键字紫、函数蓝、类型青、字符串金、
  数字橙、注释灰斜体、属性浅蓝等）；`HighlightedCode` 用于 `Code` 与 Markdown 围栏代码块，
  `HighlightedLine` 用于带行号的 `Snippet`。按用户后续反馈「不要左右滑动，可以换行显示」，
  三类代码块全部使用 `whiteSpace: pre-wrap; overflowWrap: anywhere` 并移除横向 ScrollView；
  Snippet 行号 `flexShrink:0` + 18px 行高，代码列 `flex:1; minWidth:0`，续行对齐代码列。
  `client/markdown.tsx` 的围栏代码块也换成会换行的 `HighlightedCode`。
- 验证：`npm run typecheck`、`npm run build:client` 通过；`npm test` 21 files / **208 tests**
  全部通过（新增 `shared/logic/highlight.test.ts` 8 项：Go 截图原例、TS、Python、JSON/YAML、
  HTML、SQL/Shell/Diff、文本逐字符保真）。亮/暗主题 headless Chrome（720px 卡片）视觉检查：
  Go 行号块、TypeScript、JSON 三类均着色、长行自动换行、无横向滚动容器。
