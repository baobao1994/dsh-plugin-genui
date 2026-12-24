# Checklist 与第二、三轮组件截图示例（DSH 真实界面）

来源：DSH Desktop 0.3.0-rc.4 Web GUI（127.0.0.1:41080），
1280×813 视口；打开 **Gen-UI 组件画廊 → 搜索对应组件** 或 **演练场** 截取。
截图从真实页面裁剪（去掉左侧 DSH 边栏与工具条），未修图；使用 DSH `--dsw-alias-*` token 后的浅/深配色。

| 文件 | 展示了什么 |
| --- | --- |
| `checklist-summary-light.png` | 浅色：总结多选示例（`min: 2, max: 3`）；说明 / Recommended / P0 meta / 图标 / 已选计数 / Clear / Form 提交都在同一张卡里；已选 2/3 |
| `checklist-summary-dark.png` | 同一状态在 DSH 深色主题下的样子（仅切 `data-ds-dark-theme`，值保持不变） |
| `checklist-limit-light.png` | 选到上限：`3 selected / 3 · limit reached`；第 4 项（disabled + reason）置灰且不可点 |
| `checklist-limit-playground.png` | 演练场里的上限实验：4 个可选选项 + `max: 3`，勾 A/B/C 后 D 自动置灰，`picked=a,b,c` 验证状态；刷新后选择仍保留 |
| `form-progress-blocked.png` | 第二轮：`Form` 的 `Answered 0 / 3` 进度条、blocker 文案和置灰的提交按钮；`required: true` 的 Checklist 未选前不能提交；选一个后 `Answered 1 / 3` 并恢复可提交 |
| `when-conditional.png` | 第二轮：`When($plan == "Pro", [...])`；切到 Basic 时 Slider 与文案消失、出现 Callout，切回 Pro 恢复 |
| `visual-sandboxed-html.png` | 第二轮：`Visual(html)` 的卡内自包含 HTML；沙箱 iframe 内点「点我」变成「已点击 1 次」 |
| `echart-full-option.png` | 第三轮：`EChart(option, 320, title)` 的完整 ECharts option；折线、渐变面积、图例、tooltip、dataZoom 可用 |
| `mermaid-state-diagram.png` | 第三轮：`Mermaid(code)` 用真实 Mermaid 13 渲染 `stateDiagram-v2`（含中文边标签） |
| `scene3d-primitives.png` | 第三轮：`Scene3D(meshes)` 的五个 three.js 基础体；可拖拽旋转、滚轮缩放、双击复位 |
| `katex-math.png` | 第三轮：`Math(tex, display: true)` 的 KaTeX 分式 / 求和公式；拖动 `$n` 后积分公式实时变化 |
| `row-equal-height.png` | 追加修复：Row 示例三张 Metric 卡片高度对齐（原本 75 / 60 / 60 px，因为 note 长短不同）；Row / Grid 的所有 cell 现在都会撑满最高单元格 |

## 自测记录

- `npm run typecheck` 通过；`npm run build` 通过。
- `npm test`：19 个测试文件、**194 项**测试通过。
  - `shared/logic/checklist.test.ts`：富选项解析 / 别名 / 流式空对象 / max 上限 / 切换顺序 /
    总结多选 `formMessage` / 标量状态告警 / 富选项 spec 编译求值 / `checklistNeed` /
    `formProgress` blockers 与进度。
  - `src/dsh/dsh.test.ts`：新增 DSH token 映射测试、same-turn `agent/turn-stopping`
    `steer` 反馈 / 去重 / aborted 跳过。
  - `shared/logic/heavy-renderers.test.ts`：ECharts option 的 HTML/url() 过滤、tooltip richText、
    数组预算、坏根对象；Mermaid 补 `flowchart TD`；Scene3D mesh 白名单 / 数值夹取 / 两值尺寸。
- 真实 DSH UI（第一轮 + 第二轮实测）：
  - 画廊：组件 88 → 90，示例 177 → 178 → 181；新示例均被列出并渲染。
  - Checklist：点整行选项 → 计数 `2 selected / 3`；点 Clear → `0 selected / 3`；
    选到 3 项 → `limit reached`；旧 `gallery/Checklist.ui` 纯字符串选项仍工作（Ready 25% → 50%）。
  - 切浅/深色、整页刷新后选择仍在；第一轮 summary Form 预览消息为
    `预览模式，将发送：可多选 · 最多 3 项: 补回归测试, 更新指令文档`
    （Form 会把 Checklist 的 value 映射为 label；第二轮 label 已改为「至少选 2 项 · 最多 3 项」）。
  - Form：`Answered 0 / 3` → 未选必填项时 `提交` 呈 disabled（aria-disabled=true）→ 选方案 A 后
    `Answered 1 / 3`、aria-disabled 移除。
  - `When`：Pro → Basic 时 Slider 卸载、Callout 出现，切回恢复。
  - `Visual`：iframe 内「点我」点击后文案变为「已点击 1 次」。
  - DSH tokens：加载后浅色强调色从 Paseo 绿 `#20744A` 变为 `--dsw-alias-button-primary-fill`
    (`#0f1115`)，深色为 `#f9fafb`；深色 surface 来自 bg-layer tokens，文字/边框来自 label/border tokens。
- 真实 DSH UI（第三轮实测）：
  - 画廊：组件 90 → 94，示例 181 → 185；内容 13 / 数据 17 / 媒体 6 个。
  - `EChart`：动态 import ECharts 6 后 canvas 出现，完整 option 图正常渲染。
  - `Mermaid`：动态 import Mermaid 13 后状态图 SVG 正常渲染，中文边标签正常。
  - `Scene3D`：动态 import three 0.188，五个基础体渲染；wheel 缩放、pointer drag 旋转后画面变化；
    修了 `size: [0.9, 0.25]`（torus / cone / cylinder 两值尺寸）被误读为三元默认的 bug。
  - `Math`：KaTeX 0.19 公式 + 20 个 WOFF2 内嵌字体正常；点 + 后 n=3→4，积分结果 1/4→1/5。
  - `dist/client.js`：1.4 MB → 约 12 MB（4 个引擎同包；运行时动态 import，未用到时不执行）。
- 追加：`Row` / `Grid` 等高修复（`client/components/layout.tsx`）—— 逐组 DOM 度量后，
  卡片级高度差清零；只剩 Icon 的 16px svg 对 20px 行高属自然差异，不拉伸。
- 追加（2026-12-24）：全画廊 185 示例 + 4 个回归 spec 的 1200/620 两档 DOM 审计，
  修复 Carousel 卡片不等高与固定宽被压扁（320px→131px）、Row/Grid 换行 3+1 拉伸、
  OptionCards/Choice 孤儿拉伸、Gallery 末行拉满、Board 列被压缩；新增
  `shared/logic/layout.test.ts` 6 项，`npm test` 20 files / 200 tests 通过，typecheck / build 通过。
- 截图是 1280×813 原始整页捕获的裁剪版（原始整页含左侧 DSH 边栏，未入库）。
