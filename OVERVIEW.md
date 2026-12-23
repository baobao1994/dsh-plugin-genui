Generative UI lets agents answer with interactive charts, diagrams, maps, plans, tables, and forms rendered inline in the DeepSeek Harness (DSH) chat interface.

Instead of replying only with plain Markdown tables or pasted command output, agents write ```ui and ```app code blocks (or invoke `render_ui`). The plugin compiles and renders those blocks live while the reply streams. Sliders, toggles, editable tables, and decision weights recompute locally in the browser without extra model calls. Buttons and forms queue or send choices back to the active DSH session.

## Setup

Requires DSH (`>=0.2.1-rc.1 <0.4.0-0`). Git and the GitHub CLI (`gh`) on the host are optional and used only when a block includes `Changes()`, `Commits()`, or `PullRequest()`.

When automatic instructions are enabled, DSH injects the Generative UI component reference into the session system prompt (`interpolate: false`). For manual use, run `/genui` in chat, `/genui-demo [ComponentName]` to render an example inline, or `/genui-gallery` (or the sidebar icon) to open the **Gen-UI Gallery** and interactive Playground.

## Capabilities and data access

- **94 components in 10 groups**: Layout, Content, Data, Media, Inputs, Widgets, Project, Dev, Manage, and Evidence.
- **Heavy renderers on demand**: `EChart(option, ...)` passes a sanitized full ECharts option to ECharts 6 (tooltips, dataZoom, visualMap); `Mermaid(code, ...)` uses Mermaid 13 for state/class/ER/gantt/pie diagrams; `Scene3D(meshes, ...)` draws three.js primitives with drag-orbit, wheel zoom and double-click reset; `Math(tex, display?)` renders KaTeX formulas (WOFF2 fonts are embedded in the client). The engines are imported only when the component is mounted.
- **Interactive forms and structure**: `Checklist` supports rich one-row options plus `max`, `min` and `required`; `Form` shows `Answered X / Y`, a progress bar and blocks submit until mandatory picks are made. `When(condition, children)` conditionally renders children; `Visual(html)` embeds self-contained sandboxed HTML inside a card; `Row`/`Grid` cells equalize card heights.
- **DSH theme tokens and layout**: light/dark colors follow the host's `--dsw-alias-*` tokens (including `button-primary-fill` from `theme.ts`), falling back to the Paseo palette when tokens are absent. The gallery exposes 94 components / 185 examples.
- **Confined file reading**: `Load(path)`, `Snippet(path, from, to)`, and `Image(path)` read JSON, CSV, TSV, logs, test reports (Vitest, Jest, JUnit), coverage (`lcov`, Istanbul, `coverage.py`, Go), lint and typecheck findings (ESLint, SARIF, `tsc`, Ruff), HAR traces, and benchmarks. Reads are strictly confined to the session's workspace directory, its per-session thread storage directory (`$DSH_THREAD_STORAGE` at `/tmp/dsh-genui-storage/<sessionId>`, also accepting `$BB_THREAD_STORAGE/` and `$PASEO_THREAD_STORAGE/` prefixes), `/tmp`, and any extra folders configured in settings.
- **Live workspace and git state**: `Changes()`, `Commits()`, `PullRequest(target?)`, `Threads()`, and `Environments()` read the workspace's git diff, commits, pull request status (current branch, PR number, `owner/repo#N`, or GitHub PR URL), subagent sessions, and git worktrees on the host.
- **Replies the user builds**: `Queue(...)`, `comments: true`, `editable: true`, and `Other()` collect queued reply fragments in the browser per session and render a composer dock above the input bar where parts can be removed, sent together, or cleared.
- **Optional `render_ui` tool**: Agents can validate a `ui` spec with `render_ui` before showing it; invalid specs throw tool errors in the same turn so the model can fix them without showing broken UI. Approved automatically via `tools/pre-execute`.
- **Repair of broken blocks**: At `agent/turn-stopping`, the server checks the closed ```ui blocks in the current assistant reply and steers a `[genui]` diagnostic back into the same turn with `agent.steer`, so the model can fix the fence before the turn ends. A deduped `turn/end` follow-up remains as the cross-turn fallback (child/subagent sessions skipped). Turning off automatic instructions or auto-repair disables this.
- **Sandboxed mini-apps**: ```app blocks run self-contained HTML and JavaScript inside a sandboxed iframe (`sandbox="allow-scripts"`) with a network-blocking Content Security Policy.
- **Settings and web lookups**: Under **Plugins -> @liuxing7954/dsh-plugin-genui**, settings persist in `$DSH_HOME/genui/settings.json` to control automatic instructions, auto-repair, the Gallery sidebar entry, server-side web lookups, and extra readable folders. When web lookups are enabled, `POST /genui/api` proxies Wikimedia Commons searches, Photon geocoding, OpenStreetMap/Amap tiles, and HTTPS images behind DSH host owner authentication and private-IP SSRF checks.

## Limits

File reads outside the session's workspace, thread storage, `/tmp`, and configured extra folders are refused; agents are instructed to copy generated artifacts into `$DSH_THREAD_STORAGE` first. Web RPCs (`POST /genui/api`) require DSH owner admission and allowed loopback/same-host/`app:`/`null` origins.
