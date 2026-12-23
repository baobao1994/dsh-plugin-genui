# dsh-genui-main 可借鉴项 & 本轮改进（2026-12-22）

参考仓库：`/Users/gww/Desktop/开发项目/共创项目/dsh-plugins/dsh-plugin-genui/dsh-genui-main`
(= `@changfenhuang/dsh-genui` 0.21.0，MIT，omdsh-dev/dsh-genui)

当前仓库：`dsh-plugin-genui-src`（`@liuxing7954/dsh-plugin-genui` 0.4.3，Apache-2.0，
port 自 `anh-chu/paseo-plugin-genui`）。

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

重组件（ECharts / Mermaid / 3D / KaTeX / 二维码 / Panel / 导出）仍是大工程，不在
“下一步可选”四项内，留待单独一轮。
