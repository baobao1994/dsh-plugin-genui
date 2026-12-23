# Gen-UI 第三轮宣传配文（草稿）

> 配套 7 图：`posters/01-cover.png` ~ `07-gallery.png`（1080×1440，3:4）
>
> 这轮重点：ECharts、Mermaid、Scene3D、KaTeX 接入；Checklist `min` / `required`、
> Form 提交进度；DSH `--dsw-alias-*` 双主题；`When` / `Visual`。

## 主标题（任选）

1. AI 的回复，开始「动」起来了
2. 除了表格和滑块，现在还能画图、转 3D、算公式
3. 给 DeepSeek Harness 的回复，加了四个「重引擎」

## 小红书正文

```
平时用 AI 对比方案、拆步骤，常常是一大段纯文字。

这轮把 DeepSeek Harness 的生成式 UI 插件又往前推了一步：
📊 ECharts 6 完整 option：tooltip、图例、dataZoom、visualMap 都能直接写进回复；
🧭 真正的 Mermaid 13：状态图、类图、ER、甘特图、饼图不再受限；
🧊 Scene3D：three.js 五个基础体，拖拽旋转、滚轮缩放、双击复位；
∑ KaTeX 0.19：分式、求和、矩阵，拖参数公式实时联动；
✅ Checklist 支持 min / required，Form 会显示 Answered X/Y 进度并拦截未选够的提交；
🎨 还跟上了 DSH 的 --dsw-alias-* 主题 token，深浅色自动切换。

现在一共有 94 个组件、185 个示例，都在「Gen-UI 组件画廊」里可以直接试。
组件体系与 DSL 来自开源项目 paseo-plugin-genui（Apache-2.0），这次主要是重引擎接入、
表单进度、主题 token 和交互细节的补全。
#前端开发 #UI设计 #AI工具 #DeepSeek #独立开发
```

## 7 页图注

| 页 | 图注 |
| --- | --- |
| 01 | 别再啃 AI 文字墙了：回复秒变可交互卡片，还能画图 · 3D · 公式 |
| 02 | EChart：完整 ECharts option 直接长在回答里 |
| 03 | Mermaid 13：状态图 / 类图 / 甘特图，这回是「真 Mermaid」 |
| 04 | Scene3D：让答案「站」起来，拖拽旋转、滚轮缩放 |
| 05 | KaTeX：公式在对话里随参数实时联动 |
| 06 | Checklist：总结后直接打钩，必填没选够 Form 会拦住提交 |
| 07 | 94 个组件、185 个示例，一行命令进 Gen-UI 组件画廊 |

## 说明

- 开源适配：fork 自 paseo-plugin-genui（Apache-2.0）；不是官方 DeepSeek 产品。
- 互动/拖拽/公式计算都在浏览器本地完成，点发送才会把选中的内容发回会话。
- 本配文不含网址；如需放置仓库入口，请按所在平台规则自行补充。
