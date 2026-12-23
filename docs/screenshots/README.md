# Checklist 改版截图示例（DSH 真实界面）

来源：DSH Desktop 0.3.0-rc.4 Web GUI（127.0.0.1:41080），
1280×813 视口；打开 **Gen-UI 组件画廊 → 搜索 Checklist → 总结多选示例** 或 **演练场** 截取。
截图从真实页面裁剪（去掉左侧 DSH 边栏与工具条），未修图。

| 文件 | 展示了什么 |
| --- | --- |
| `checklist-summary-light.png` | 浅色：总结多选示例；说明 / Recommended / P0 meta / 图标 / 已选计数 / Clear / Form 提交都在同一张卡里；已选 2/3 |
| `checklist-summary-dark.png` | 同一状态在 DSH 深色主题下的样子（仅切 `data-ds-dark-theme`，值保持不变） |
| `checklist-limit-light.png` | 选到上限：`3 selected / 3 · limit reached`；第 4 项（disabled + reason）置灰且不可点 |
| `checklist-limit-playground.png` | 演练场里的上限实验：4 个可选选项 + `max: 3`，勾 A/B/C 后 D 自动置灰，`picked=a,b,c` 验证状态；刷新后选择仍保留 |

## 自测记录

- `npm run typecheck` 通过；`npm run build` 通过。
- `npm test`：18 个测试文件、178 项测试通过。
  - `shared/logic/checklist.test.ts`：富选项解析 / 别名 / 流式空对象 / max 上限 / 切换顺序 /
    总结多选 `formMessage` / 标量状态告警 / 富选项 spec 编译求值。
- 真实 DSH UI（本轮实测）：
  - 画廊实例数 177 → 178，新 `gallery/Checklist-summary.ui` 被列出并渲染。
  - 点击整行选项 A/B → 计数 `2 selected / 3`；点 Clear → `0 selected / 3`，状态清空。
  - 选到 3 项 → 显示 `limit reached`。
  - 旧 `gallery/Checklist.ui` 纯字符串选项仍工作：点 Migrations 后 Ready 25% → 50%。
  - 切换浅/深色后保持已选状态（2/3）；整页刷新后 `picked` 仍在。
  - summary Form 提交时预览消息为：
    `预览模式，将发送：可多选 · 最多 3 项: 补回归测试, 更新指令文档`
    （Form 会把 Checklist 的 value 映射为 label，用户读得懂、模型也拿得到）。
- 截图是 1280×813 原始整页捕获的裁剪版（原始整页含左侧 DSH 边栏，未入库）。
