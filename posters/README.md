# Gen-UI 宣传海报（1080 × 1440，3:4，12 张 + 小红书备用版）

这组 12 张海报沿用同系列 `dsh-plugin-genui` 的海报设计语言：浅色绿调、顶部圆点标签、
大标题、真实界面截图窗口、右上角编号 pin、底部「生成式交互 UI 笔记」页脚与
`NN / 12` 统一页码。`src/poster.css` 及 `01`、`02`–`05`、`11` 的版式来自
`../dsh-plugin-genui/src/`，`06`–`10`、`12` 是本仓库为当前版本新写的页面。

阅读顺序：认识改变（01–02）→ 日常交互（03–05）→ 重装引擎（06–09）→ 表单（10）→
双主题（11）→ 总览与安装（12）。

每张海报右上角都有账号角标：36px 圆头像 + `牛马集结`（14px / 800），与左侧 tag
同一行（top 41 / right 36）。头像裁自 `remotion-videos/public/brand/niuma-icon-1024.png`
的头部区域，保存在 `src/assets/niuma-avatar.png`，由 CSS 裁圆并加 2px 青绿描边；
深色 `11-theme` 用浅色文字。头像保留了头部，和抖音主页里的圆头像一致。

| 文件 | 主题 | 素材来源 |
| --- | --- | --- |
| `01-cover.png` | 封面：「别再啃 AI 文字墙了！」+ ECharts / Mermaid / Scene3D / KaTeX 四个 pill | 参考封面骨架，文字已改为本轮版本 |
| `02-before-after.png` | 同样是「对比两个方案」，文字墙 vs 结构化卡片 | 参考海报，页码 / 页脚统一 |
| `03-interactive.png` | Slider / Metric / Decision：拖动滑块本地重算 | 参考海报 |
| `04-plan-queue.png` | Plan 勾选 + 逐条批注 + 待发送队列 | 参考海报 |
| `05-map-travel.png` | 中文地图底图 + 6 站旅行路线（标志性场景保留） | 参考海报 |
| `06-echart.png` | EChart：完整 ECharts 6 option、tooltip / dataZoom / visualMap | `docs/screenshots/echart-full-option.png` |
| `07-mermaid.png` | Mermaid 13：stateDiagram-v2 / class / ER / gantt / pie | `docs/screenshots/mermaid-state-diagram.png` |
| `08-scene3d.png` | Scene3D：three.js 五种基础体，拖拽旋转、滚轮缩放、双击复位 | `docs/screenshots/scene3d-primitives.png` |
| `09-math.png` | KaTeX 0.19：公式随 `$n` 滑块联动 | `docs/screenshots/katex-math.png` |
| `10-checklist.png` | Checklist 富选项 + `min` / `required` + Form 进度 | `docs/screenshots/checklist-summary-light.png` |
| `11-theme.png` | 浅色 / 深色双主题，跟随 DSH `--dsw-alias-*` token | 参考海报（主题页本地化） |
| `12-gallery.png` | 94 个组件 / 185 个示例、安装命令与入口 | 纯 HTML/CSS 排版 |
| `12-gallery-xiaohongshu.png` | **小红书备用版**：10 个分组总览 + 功能 chips，无安装命令 / 包名 / 入口命令 / 仓库署名 | 同 `12-gallery` 改版，源码 `p12-gallery-xiaohongshu.html` |

06–10 的截图均来自 DSH `0.3.0-rc.4` 真实界面的 `docs/screenshots/`，没有修图；海报其余
部分是 HTML/CSS 排版（540 × 720 CSS 像素，`deviceScaleFactor: 2` → 1080 × 1440）。

## 小红书备用版

`12-gallery.png` 里的 `dsh plugin ... add @liuxing7954/dsh-plugin-genui`、`/genui-gallery`、
`/genui-demo` 等入口，按用户反馈发小红书会被判「违规引流」。所以另出了同样 1080×1440 的
`12-gallery-xiaohongshu.png`：

- 去掉安装命令、包名、slash 入口、仓库署名、「DSH」字样和外链暗示；
- 换成 **10 个分组 + 组件数量**（布局 9 / 内容 13 / 媒体 6 / 数据 17 / 输入 19 /
  小组件 4 / 项目 6 / 开发 9 / 管理 7 / 证据 4），以及「能点、能拖、能重算」的功能 chips；
- 保留 94 / 185 / 194 三张指标卡、右上角「牛马集结」头像角标与 `12 / 12` 页码。

发小红书时第 12 张请用 `12-gallery-xiaohongshu.png`，不要用原版 `12-gallery.png`。

## 重新生成

需要本机有 Google Chrome。默认找 macOS 的 Chrome 路径，也可用 `CHROME_BIN` 覆盖：

```bash
node posters/src/render.mjs                 # 12 张主海报 + 小红书备用版
node posters/src/render.mjs p06 p09         # 只渲染 06、09
CHROME_BIN=/path/to/chrome node posters/src/render.mjs
```

脚本用 headless Chrome 的 `--screenshot`（`--force-device-scale-factor=2`、
`--window-size=540,720`）出图。源码在 `posters/src/pages/pNN-*.html`，共享样式
`posters/src/poster.css`；文件名 `p06-echart.html` 会渲染为 `posters/06-echart.png`，
`p12-gallery-xiaohongshu.html` 会渲染为 `posters/12-gallery-xiaohongshu.png`。

## 发布配文草稿

见 [`copywriting.md`](./copywriting.md)（含 12 页图注、主标题与话题标签）。
本轮不做视频，也没有保留录屏脚本。

## 说明

- 06–10 的截图是「生成式 UI 组件画廊」真实运行的裁剪预览，不是概念样机。
- 01 的「文字墙 → 对比表格」、02–05 / 11 的矢量卡片稿沿用同系列海报设计。
- 12 的 `/genui-gallery`、`/genui-demo EChart` 与 `dsh plugin --profile web add ...`
  是当前插件的真实入口；**小红书请改用 `12-gallery-xiaohongshu.png`**。
