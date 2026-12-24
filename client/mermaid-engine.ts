import type { PluginTheme } from "@getpaseo/plugin";

/**
 * Mermaid mutates global config for every render, so all renders in this tab go
 * through one promise queue. The engine itself is dynamically imported so a
 * session that never renders a Mermaid block never executes it.
 */
let engine: Promise<typeof import("mermaid")> | null = null;
let queue: Promise<unknown> = Promise.resolve();

export function renderMermaidSvg(id: string, source: string, theme: PluginTheme): Promise<string> {
  const job = queue.then(async () => {
    const mod = await (engine ??= import("mermaid"));
    const mermaid = mod.default;
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      suppressErrorRendering: true,
      theme: "base",
      themeVariables: {
        darkMode: theme.mode === "dark",
        background: "transparent",
        primaryColor: theme.colors.surface2,
        primaryTextColor: theme.colors.foreground,
        primaryBorderColor: theme.colors.border,
        secondaryColor: theme.colors.surface2,
        tertiaryColor: theme.colors.surface1,
        textColor: theme.colors.foreground,
        mainBkg: theme.colors.surface2,
        nodeBorder: theme.colors.border,
        clusterBkg: theme.colors.surface1,
        clusterBorder: theme.colors.border,
        lineColor: theme.colors.foregroundMuted,
        edgeLabelBackground: theme.colors.surface1,
        titleColor: theme.colors.foreground,
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
        fontSize: "13px",
      },
      flowchart: { useMaxWidth: true },
      sequence: { useMaxWidth: true },
      gantt: { useMaxWidth: true },
    });
    const result = await mermaid.render(id, source);
    return result.svg;
  });
  queue = job.then(
    () => undefined,
    () => undefined,
  );
  return job;
}
