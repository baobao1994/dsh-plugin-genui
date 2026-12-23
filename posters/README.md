# Gen-UI 第三轮宣传海报（1080 × 1440，3:4）

这组 7 张海报沿用同系列 `dsh-plugin-genui` 的海报设计语言：
浅色绿调、顶部圆点标签、大标题、真实界面截图窗口、右上角编号 pin、底部
「生成式交互 UI 笔记」页脚。`src/poster.css` 与 `p01-cover.html` 的骨架来自
`../dsh-plugin-genui/src/`；`02`–`07` 是本仓库为第三轮新增内容写的页面。

| 文件 | 主题 | 用到的真实截图 |
| --- | --- | --- |
| `01-cover.png` | 封面 ·「别再啃 AI 文字墙了！」+ 4 个重引擎 pill | 全 CSS 重绘的缓存对比表 |
| `02-echart.png` | EChart：完整 ECharts 6 option | `docs/screenshots/echart-full-option.png` |
| `03-mermaid.png` | Mermaid 13：状态图与「真的 Mermaid」 | `docs/screenshots/mermaid-state-diagram.png` |
| `04-scene3d.png` | Scene3D：three.js 基础体、拖拽/滚轮/双击 | `docs/screenshots/scene3d-primitives.png` |
| `05-math.png` | KaTeX 0.19：公式随 `$n` 滑块联动 | `docs/screenshots/katex-math.png` |
| `06-checklist.png` | Checklist 富选项 + min / required + Form 进度 | `docs/screenshots/checklist-summary-light.png` |
| `07-gallery.png` | 94 个组件 / 185 个示例、安装命令与入口 | 纯 HTML/CSS 排版 |

截图均来自 DSH `0.3.0-rc.4` 真实界面的 `docs/screenshots/`，没有修图；海报其余
部分是 HTML/CSS 排版（540 × 720 CSS 像素，`deviceScaleFactor: 2` → 1080 × 1440）。

## 重新生成

需要本机有 Google Chrome。默认找 macOS 的 Chrome 路径，也可用 `CHROME_BIN` 覆盖：

```bash
node posters/src/render.mjs                 # 全部 7 张
node posters/src/render.mjs p02 p04         # 只渲染 02、04
CHROME_BIN=/path/to/chrome node posters/src/render.mjs
```

脚本用 headless Chrome 的 `--screenshot`（`--force-device-scale-factor=2`、
`--window-size=540,720`）出图。源码在 `posters/src/pages/pNN-*.html`，共享样式
`posters/src/poster.css`；文件名 `p02-echart.html` 会渲染为 `posters/02-echart.png`。

## 发布配文草稿

见 [`copywriting.md`](./copywriting.md)（含 7 页图注、主标题与话题标签）。
录屏脚本见仓库根目录 [`demo-prompts.md`](../demo-prompts.md)。

## 说明

- 02–06 的截图是「生成式 UI 组件画廊」真实运行的裁剪预览，不是概念样机。
- 01 的「文字墙 → 对比表格」为纯 HTML 复刻版式，用来讲清 Before / After。
- 07 的 `/genui-gallery`、`/genui-demo EChart` 与 `dsh plugin --profile web add ...`
  是当前插件的真实入口。
