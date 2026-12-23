# GenUI 录屏演示 — 四幕 prompt + 操作指南

> 用途：为 dsh-plugin-genui 的 README 录制演示视频。
> 参考了同系列 `dsh-genui-main/demo-prompts.md` 的四幕结构，但这里全部改成当前插件的 `ui` DSL（不是 dsh-ui JSON）。

## 准备（每次录屏前）

1. 确认 DSH Web 已加载本仓库（profile 里的 `link:` 包）并硬刷新浏览器
2. 新建会话
3. 开录：macOS `Cmd+Shift+5`（区域录制）或 ScreenFlow / OBS
4. 建议窗口宽度 1280–1440，深色或浅色主题都可以；本插件的卡片会跟着 DSH token 走
5. 录完按文末「剪辑建议」裁剪成 60–90 秒

---

## 第一幕：数据到图（约 60–90 秒）

> 展示：Metric、Table、Chart、EChart 与文字穿插排版。

```
接下来请为 Gen-UI 插件 README 演示视频输出第一幕内容：主题是「Gen-UI · 数据到图」。

规则：
1. 用 `ui` 围栏输出，组件要穿插在 1–2 句的简短中文解释之间，让 UI 成为回答的一部分
2. 顶层 Card，标题「Gen-UI · 数据到图」
3. 按顺序完整输出：
   - Text 段落（标题 + 一句说明）
   - Row：三个 Metric（带 note 和 tone），例如本周收入 / 订单数 / 转化率
   - EChart：完整 option 的折线 + 柱状组合图，带 tooltip、legend、xAxis 类目和两条 series
   - Chart：一个轻量 pie 或 bar，用于对比
   - Table：5 行 4 列的订单表，部分单元格用 Badge（good / warn）
   - Steps：3 步的上线清单
4. 不要写函数，只写 JSON 可表达的 option；数据要有真实感
5. 结尾用一句话收束
```

录制提示：数字可悬停 tooltip，图例可点选隐藏系列；镜头停留在 EChart 上 2–3 秒。

---

## 第二幕：重装升级（约 90–120 秒）— 全场高光

> 展示：Mermaid、Scene3D、KaTeX 三个重型渲染组件，以及一个 `When` 条件块。

```
继续输出第二幕：主题是「Gen-UI · 重装升级」。

规则：
1. 用 `ui` 围栏，组件穿插在简短文字之间
2. 顶层 Card「Gen-UI · 重装升级」，按顺序输出：
   - Mermaid：stateDiagram-v2，三段状态（Draft → InReview → Published），带中文边标签
   - Scene3D：meshes 用 box / sphere / cone / cylinder / torus 各一个，颜色不同，title「几何演示」
   - $n = 3 的 Math：块级公式 \int_0^1 x^n dx = 1/(n+1)，把 n 插进 tex 字符串
   - Slider($n, 1, 8, label: "指数 n")，上面放 Math，下面是公式结果
   - When($n >= 5, [Callout("n ≥ 5 时公式才显示这一行", "info")])
3. 用文字提示观看者「拖动 n 看公式变化」「拖拽 3D 转一圈」
4. 结尾用一句话收束
```

录制提示：先把 3D 拖两圈，再滚轮放大；拖 `n` 从 3 到 4–5 时放慢。Mermaid 渲染完成后停 2 秒再往下滑。

---

## 第三幕：多选与表单（约 60–90 秒）

> 展示：Checklist 富选项、`min` / `required`、Form 进度条与提交拦截、`Visual`。

```
继续输出第三幕：主题是「Gen-UI · 总结多选与表单」。

规则：
1. 用 `ui` 围栏，组件穿插在简短文字之间
2. 顶层 Card「Gen-UI · 总结多选与表单」
3. 先给一段总结，然后：
   - $picked = [] + Form，里面放 Checklist($picked, [...], label: "至少选 2 项 · 最多 3 项", min: 2, max: 3)
   - 选项至少 4 个，使用 {value, label, detail, meta, recommended?, disabled?, reason?} 富选项
   - Form 再加一个 TextArea($note, label: "补充说明") 和 submit "按所选开始"
   - 加一个 $feature = "basic" 的 Choice；When($feature == "pro", [Slider(...)]) 只显示 Pro 选项
   - 最后放一个 Visual("<button onclick='this.textContent=...'>点我</button>") 自包含 HTML
4. 用文字提示「点整行选项」「没够 2 项时提交按钮会灰掉」「可以点一下点的计数器」
```

录制提示：先选 1 项，显示 `Answered 1 / 3` 与 blocker、提交置灰；再选一项，进度变 `2 / 3` 并恢复按钮。计算器改成 `Visual` 里的小 HTML 按钮更直观。

---

## 第四幕：事件循环（约 60–90 秒）— 收尾

> 展示：按钮 `Send(...)` → 用户消息 → 模型生成新的 `ui` 代码块。

```
继续输出第四幕：主题是「Gen-UI · 事件循环」。

规则：
1. 用 `ui` 围栏，顶层 Card「服务监控」
2. 输出一个服务监控面板：
   - 4 个 Metric：CPU 42% / 内存 6.8 GB / 请求 128.4k / 延迟 87 ms
   - a Choice($env, ["staging", "production"], label: "运行环境")
   - Button("刷新数据", Send("刷新当前服务监控面板"), variant: "primary")
   - Button("切到 production", Send("把监控面板切到 production 环境"), variant: "secondary")
   - 一个 Callout("点按钮，我会接到你的消息后刷新面板。", "info")
3. 用文字提示观看者：「点刷新数据，或切到 production，我会重新生成」
4. 收到我发来的消息后，每次都用一段新的 `ui` 代码块回应（比如 CPU 变 63%、延迟 112 ms），用一两句中文说明，不要输出无关内容
```

录制提示：按钮点击后消息会把等待时间拉长，剪辑时把模型回复的等待压成 1 秒转场。

---

## 剪辑建议（README demo，目标 60–90 秒）

| 镜头 | 素材 | 时长 |
| --- | --- | --- |
| 开场 | 第一幕开头：文字 + Metric 流式出现 | 0:00–0:10 |
| 数据 | EChart tooltip + 图例、Table | 0:10–0:22 |
| 重装 | 第二幕：Mermaid 状态图 | 0:22–0:30 |
| 高光 | Scene3D 拖拽旋转 + 缩放 | 0:30–0:42 |
| 公式 | 拖动 n，公式 1/4 → 1/5 | 0:42–0:50 |
| 交互 | 第三幕 Checklist 选 1 项 → 2 项，Form 从 blocked 到可提交 | 0:50–1:05 |
| 收尾 | 第四幕 点刷新 → 新面板 | 1:05–1:25 |

节奏提示：

- 3D 拖拽和公式滑块放慢；每个组件渲染完、动画停稳再操作
- 不要在模型流式输出时强行点；等按钮/滑块能用
- 如果某一幕超长，可直接停掉再发「继续」让模型续写
- 录制建议不带侧栏中的会话标题（可裁 16:9 区域），避免泄露自用会话名
