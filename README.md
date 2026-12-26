# DSH 生成式 UI 插件

**智能体直接在 DeepSeek Harness（DSH）对话里画出图表、表格、地图、计划和表单。**

本插件从 [anh-chu/paseo-plugin-genui](https://github.com/anh-chu/paseo-plugin-genui) 迁移而来（上游 fork 自 [ComicBit/bb-plugin-genui](https://github.com/ComicBit/bb-plugin-genui)，Apache-2.0），面向 DSH `>=0.2.1-rc.1 <0.4.0-0`（同时兼容 0.2.x 与 0.3.x）原生运行。对宿主零侵入：通过 Cordis bundle 补丁、Lazy-CJS Web 客户端注入和 owner 鉴权的 HTTP RPC 接入，不改 DSH 源码。

## 效果预览

以下截图来自 DSH 真实运行界面：对话卡片、暗色主题、中文地图与实时演练场。

<table>
  <tr>
    <td width="50%"><img src="https://raw.githubusercontent.com/liuxing7954/dsh-plugin-genui/main/assets/screenshot-chat.png" alt="对话内交互卡片与待发送队列" width="100%"></td>
    <td width="50%"><img src="https://raw.githubusercontent.com/liuxing7954/dsh-plugin-genui/main/assets/screenshot-gallery-dark.png" alt="暗黑模式与实时可编辑表格" width="100%"></td>
  </tr>
  <tr>
    <td width="50%"><img src="https://raw.githubusercontent.com/liuxing7954/dsh-plugin-genui/main/assets/screenshot-map.png" alt="内嵌中文底图与路线标点" width="100%"></td>
    <td width="50%"><img src="https://raw.githubusercontent.com/liuxing7954/dsh-plugin-genui/main/assets/screenshot-playground.png" alt="演练场实时编辑与即时重算" width="100%"></td>
  </tr>
</table>

## 宣传素材

- **海报（全套 12 张）**：`posters/01-cover.png` ~ `12-gallery.png`，1080×1440、3:4，沿用同系列绿调设计系统。顺序为：封面 → Before/After → Slider/Decision → 计划审批与队列 → 中文地图旅行 → EChart → Mermaid → Scene3D → KaTeX → Checklist/Form → 双主题 → 94/185 总览与安装。每张右上角带「牛马集结」圆头像账号角标（头像取 `remotion-videos` 的 `niuma-icon-1024.png`）。
- **小红书备用版**：`posters/12-gallery-xiaohongshu.png`（同样 1080×1440）。第 12 张原版含安装命令 / 包名 / 入口命令，发小红书有被判引流风险；此版去掉这些内容，改成 10 个分组总览 + 功能 chips。
- 详见 [`posters/README.md`](posters/README.md) 与配文 [`posters/copywriting.md`](posters/copywriting.md)；用 headless Chrome 从 `posters/src/pages/` 重新出图：`node posters/src/render.mjs`。
- 本轮不做视频，也不包含录屏脚本。

<p>
  <a href="posters/01-cover.png"><img src="posters/01-cover.png" alt="封面：别再啃 AI 文字墙了" width="23%"></a>
  <a href="posters/05-map-travel.png"><img src="posters/05-map-travel.png" alt="中文地图旅行路线海报" width="23%"></a>
  <a href="posters/06-echart.png"><img src="posters/06-echart.png" alt="EChart 海报" width="23%"></a>
  <a href="posters/08-scene3d.png"><img src="posters/08-scene3d.png" alt="Scene3D 海报" width="23%"></a>
</p>

## 安装与启动

已发布到 npm，包名 [@liuxing7954/dsh-plugin-genui](https://www.npmjs.com/package/@liuxing7954/dsh-plugin-genui)：

```bash
dsh plugin --profile web add @liuxing7954/dsh-plugin-genui
```

也可以直接写 GitHub 仓库短名，DSH 会从仓库拉取：

```bash
dsh plugin --profile web add liuxing7954/dsh-plugin-genui
```

或者从本地目录安装：

```bash
dsh plugin --profile web add /path/to/dsh-plugin-genui
```

装好后照常启动：

```bash
dsh --profile web
```

## 使用效果

智能体在回复里先写一句结论，再跟一个 ```ui 代码块描述界面。DSH 会把它渲染成可交互卡片：拖动滑块、切换选项时，派生表达式在浏览器里即时重算，不再调用模型；点击操作按钮则把回复排入队列或直接发回会话。代码块渲染失败时，插件先在**同一回合**用 `agent.steer` 把诊断回喂给智能体；若仍有问题，`turn/end` 的跨回合 follow-up 再兜底修复一次（同回合已修正的不会重复追发）。

一个 spec 示例：

~~~
```ui
$seats = 12
$plan = "Pro"
price = $plan == "Pro" ? 29 : 12
Card("Estimate", [
  Row([Choice($plan, ["Basic", "Pro"]), Slider($seats, 1, 50, label: "Seats")]),
  Metric("Total", "$" + fmt(price * $seats)),
  Button("Go with " + $plan, Send("Go with " + $plan), variant: "primary")
])
```
~~~

### 带说明的多选（Checklist）

`Checklist` 的 `options` 既可以是字符串，也可以是带说明的选项对象。说明、`meta`、`Recommended` 和勾选框在**同一行**，整行可点；还支持 `max` 上限、`disabled` + `reason`、已选计数和 Clear。

```ui
$picked = []
Card("总结：接下来先做哪些？", [Form([
  Checklist($picked, [
    {value: "tests", label: "补回归测试", detail: "覆盖多选、上限与禁用状态", meta: "P0", recommended: true},
    {value: "docs", label: "更新指令文档", detail: "写入总结多选的推荐写法", meta: "P1"},
    {value: "legacy", label: "重构旧示例", detail: "保留字符串选项的向后兼容", disabled: true, reason: "本轮不做"}
  ], label: "可多选，整行都能点", max: 3)
], submit: "按所选开始")])
```

智能体也可以调用可选的 `render_ui` 工具，传入 spec 和一句结论。工具会先校验 spec，再把卡片显示在工具视图里；日常回复仍以 ```ui 代码块为主。

### 重型可视化与公式

轻量的 `Chart` / `Diagram` 保留不变；要完整图表或更多图类型时按需用这四个组件（引擎在浏览器里动态 `import()`）：

- `EChart(option, height?, title?)`：直接传完整 ECharts 6 option——tooltip、图例、dataZoom、visualMap、渐变面积都可以；option 会做安全清洗（去掉 HTML / `url()` 字符串并把 tooltip 固定为 richText）。
- `Mermaid(code, title?)`：真实 Mermaid 13，支持 state / class / ER / gantt / pie 等；`securityLevel: strict`，漏写声明的 flowchart 会自动补 `flowchart TD`；SVG 按内容居中排版。
- `Scene3D(meshes, title?, height?, ambient?, background?)`：three.js 0.188，只接受 box / sphere / cone / cylinder / torus 五种基础体与有限数字；支持拖拽旋转、滚轮缩放、双击复位。
- `Math(tex, display?)`：KaTeX 0.19 公式 + 内嵌 WOFF2 字体；`display: true` 为块级公式（在 DSL 字符串里 LaTeX 反斜杠要写两个）。

另外，`When(condition, children)` 用来做条件字段，`Visual(html, title?, height?)` 把自包含 HTML 塞进卡片里的 sandbox iframe；`Checklist` 支持 `min` / `required`，`Form` 会显示提交进度并拦住未选够的提交；`Row` / `Grid` / `OptionCards` / `Carousel` 的卡片现在会自动等高，`Row` / `Grid` / `OptionCards` / `Choice` 换行时会选均衡列数（例如 4 张卡片变 2×2，而不是 3+1 拉伸），`Carousel` / `Board` / `Tabs` / `Gallery` 窄屏保持横向滚动或固定列宽；`Code`、`Snippet` 与 Markdown 围栏代码块会按语言自动做语法着色（Go / TypeScript / JavaScript / Python / JSON / YAML / SQL / Shell / HTML / CSS / Rust 等，亮暗主题各有配色）。

## 组装回复与待发送队列

卡片可以先收集内容，再决定何时发送。按钮里的 `Queue(text)` 会把文字加入待发送回复，而不是立即发出；`comments: true` 给 `Plan`、`Steps`、`List`、`Table`、`Findings`、`Decision`、`OptionCards` 的每一项加上评论入口；`editable: true` 允许直接改写条目文字；`Other()` 弹出自由输入框。

所有排队片段都显示在输入框上方的待发送回复面板里，可以逐条移除、合并发送或一键清空。

## 组件总览（94 个组件，10 个分组）

| 分组 | 组件 |
| --- | --- |
| **布局** | `Card` · `Row` · `Stack` · `Grid` · `Tabs` · `Details` · `Divider` · `When` · `Carousel` |
| **内容** | `Text` · `Math`（KaTeX） · `Callout` · `Draft` · `Metric` · `Badge` · `Icon` · `KeyValue` · `Image` · `File` · `Entity` · `Sources` · `List` |
| **数据** | `Table` · `Chart`（bar、line、area、pie、scatter、radar、funnel、heatmap） · `EChart`（完整 ECharts option） · `Sparkline` · `Progress` · `Gauge` · `SegmentedBar` · `Steps` · `Timeline` · `Calendar` · `CalendarHeatmap` · `Tree` · `Code` · `Snippet` · `Diff` · `Diagram` · `Mermaid` |
| **媒体** | `ImageSearch` · `Gallery` · `Map` · `Hotspots` · `Visual` · `Scene3D`（three.js 基础体） |
| **输入** | `Slider` · `Stepper` · `Toggle` · `Choice` · `Radio` · `Select` · `Checklist` · `ListEditor` · `Input` · `TextArea` · `DateInput` · `Rating` · `OptionCards` · `Swatches` · `EditableTable` · `Button` · `Form` · `FollowUps` · `Other` |
| **小工具** | `Timer` · `Quiz` · `Flashcards` · `Walkthrough` |
| **项目** | `Changes` · `Commits` · `PullRequest` · `Threads` · `Tests` · `Json` |
| **开发** | `Logs` · `StackTrace` · `Findings` · `Coverage` · `Dependencies` · `Pipeline` · `Benchmark` · `Waterfall` · `Treemap` |
| **管理** | `Board` · `Roadmap` · `Status` · `Plan` · `Decision` · `Estimate` · `Environments` |
| **证据** | `Acceptance` · `Compare` · `Transcript` · `Provenance` |

## 斜杠命令与界面入口

- `/genui [提示词]`：向当前会话发送生成式 UI 的格式说明，可附带一段提示词。
- `/genui-demo [组件名]`：在对话里直接渲染一个可交互的组件示例，例如 `/genui-demo Decision`。
- `/genui-gallery`：打开 **Gen-UI 组件画廊**（左侧边栏也有入口），可浏览全部示例，并在演练场里调试 spec。
- **Plugins -> @liuxing7954/dsh-plugin-genui**：配置自动注入指令、自动修复、联网检索和额外可读目录，配置写入 `$DSH_HOME/genui/settings.json`。

![Gen-UI 组件画廊：94 个组件、10 个中文分组](https://raw.githubusercontent.com/liuxing7954/dsh-plugin-genui/main/assets/screenshot-gallery-light.png)

## 开发与架构

```bash
pnpm install
npm run typecheck
npm test
npm run build
```

- `src/dsh/server.ts` 打包为 `dist/server.js`：Cordis 宿主插件，负责 `shellEnv` 注入 `$DSH_THREAD_STORAGE`、系统提示词、`render_ui` 工具、`turn/end` 自动修复、斜杠命令，以及 owner 鉴权的 `POST /genui/api`。
- `src/dsh/client.tsx` 与 `src/client/compat/*` 打包为 `dist/client.js`：Lazy-CJS 模块，挂载 DSH Web UI 插槽，并提供 Web DOM 兼容层，复用上游 `shared/` 与 `client/components/*`。四个重引擎同包（`dist/client.js` 约 13.1 MB，动态 `import()` 只在组件第一次出现时执行）；KaTeX 字体由 `node scripts/gen-katex-css.mjs` 重新生成 `client/katex-css.generated.ts`。

## 开源协议与致谢

[Apache-2.0](LICENSE)。Paseo 移植版由 [anh-chu](https://github.com/anh-chu/paseo-plugin-genui) 维护；DSL、组件目录与画廊示例来自 [ComicBit](https://github.com/ComicBit/bb-plugin-genui)。Excalifont 字体使用 SIL Open Font License（`assets/fonts/Excalifont-OFL.txt`）。ECharts（Apache-2.0）、Mermaid / three.js / KaTeX（MIT）的许可证摘要见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
