import type { PluginTheme } from "@getpaseo/plugin";
import katex from "katex";
import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { sanitizeEChartOption } from "../../shared/logic/echart";
import { normalizeMermaidSource } from "../../shared/logic/mermaid-source";
import { readScene3D } from "../../shared/logic/scene3d";
import { finiteNumber, optionalText, text, type Props } from "../../shared/logic/values";
import { ensureKatexStyles } from "../katex-style";
import { renderMermaidSvg } from "../mermaid-engine";
import { ErrorLine } from "../node-renderer";
import { useUiRuntime } from "../runtime";
import { mountScene3D } from "../three-scene";

function chartPalette(theme: PluginTheme): string[] {
  return [
    theme.colors.accent,
    theme.colors.statusSuccess,
    theme.colors.statusWarning,
    theme.colors.statusDanger,
    "#5b8def",
    "#9a6bd6",
    "#20a4a4",
    "#d3754d",
  ];
}

interface EChartsLike {
  setOption(option: unknown, options?: { notMerge?: boolean }): void;
  resize(): void;
  dispose(): void;
}

/**
 * EChart(option, height?, title?) — full ECharts via its Canvas renderer.
 * The option tree is sanitized (strings / size / tooltip mode) before it
 * reaches the engine; the library itself is imported on first use.
 */
export function EChart({ props }: { props: Props }) {
  const { theme } = useUiRuntime();
  const title = optionalText(props.title);
  const height = Math.max(140, Math.min(900, Math.round(finiteNumber(props.height) ?? 320)));
  const prepared = useMemo(() => sanitizeEChartOption(props.option), [props.option]);
  const hostRef = useRef<View | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState<string | null>(null);
  const themeKey = `${theme.mode}:${JSON.stringify(theme.colors)}`;

  useEffect(() => {
    if (prepared.option === null) return;
    const host = hostRef.current as unknown as HTMLElement | null;
    if (!host) return;
    let cancelled = false;
    let chart: EChartsLike | null = null;
    let observer: ResizeObserver | null = null;
    let onResize: (() => void) | null = null;
    setStatus("loading");
    setError(null);

    void (async () => {
      try {
        const echarts = await import("echarts");
        if (cancelled) return;
        const chartTheme = {
          color: chartPalette(theme),
          backgroundColor: "transparent",
          textStyle: { color: theme.colors.foreground },
        };
        chart = echarts.init(host, chartTheme, { renderer: "canvas" }) as unknown as EChartsLike;
        chart.setOption(prepared.option, { notMerge: true });
        if (cancelled) return;
        if (typeof ResizeObserver !== "undefined") {
          observer = new ResizeObserver(() => chart?.resize());
          observer.observe(host);
        } else {
          onResize = () => chart?.resize();
          window.addEventListener("resize", onResize);
        }
        setStatus("ready");
      } catch (cause) {
        if (cancelled) return;
        setStatus("error");
        setError(cause instanceof Error ? cause.message : String(cause));
      }
    })();

    return () => {
      cancelled = true;
      observer?.disconnect();
      if (onResize) window.removeEventListener("resize", onResize);
      chart?.dispose();
    };
    // themeKey carries the full palette; using the object itself could re-init on unrelated renders.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prepared.option, height, themeKey]);

  if (prepared.option === null) {
    return <ErrorLine message={prepared.problem ?? "EChart option is invalid"} />;
  }

  return (
    <View style={{ gap: 6 }}>
      {title !== null && title.trim() !== "" ? (
        <Text style={{ color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }}>{title.trim()}</Text>
      ) : null}
      <View
        ref={hostRef}
        accessibilityRole="image"
        accessibilityLabel={title?.trim() || "ECharts chart"}
        style={{ width: "100%", height }}
      />
      {status === "loading" ? (
        <Text style={{ color: theme.colors.foregroundMuted, fontSize: 11.5 }}>Loading ECharts…</Text>
      ) : null}
      {error !== null ? <ErrorLine message={`ECharts: ${error}`} /> : null}
      {prepared.truncated ? (
        <Text style={{ color: theme.colors.statusWarning, fontSize: 11.5 }}>
          EChart option was too large and was truncated.
        </Text>
      ) : null}
    </View>
  );
}

/**
 * Mermaid(code, title?) — real Mermaid for diagram types beyond the built-in
 * Diagram (class, state, ER, gantt, pie, …). Rendered SVG uses Mermaid's strict
 * security level and HTML labels are off.
 */
export function Mermaid({ props }: { props: Props }) {
  const { theme } = useUiRuntime();
  const title = optionalText(props.title);
  const raw = text(props.code ?? props.mermaid);
  const normalized = useMemo(() => normalizeMermaidSource(raw), [raw]);
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const reactId = useId();
  const domId = useMemo(() => `genui-mermaid-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`, [reactId]);
  const themeKey = `${theme.mode}:${JSON.stringify(theme.colors)}`;

  useEffect(() => {
    if (normalized.source === "") {
      setSvg(null);
      setError(null);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setSvg(null);
    setError(null);
    setLoading(true);
    void renderMermaidSvg(domId, normalized.source, theme)
      .then((rendered) => {
        if (cancelled) return;
        setSvg(rendered);
        setLoading(false);
      })
      .catch((cause: unknown) => {
        if (cancelled) return;
        setError(cause instanceof Error ? cause.message : String(cause));
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalized.source, domId, themeKey]);

  if (normalized.source === "") {
    return <ErrorLine message="Mermaid needs a diagram source" />;
  }

  return (
    <View style={{ gap: 6 }}>
      {title !== null && title.trim() !== "" ? (
        <Text style={{ color: theme.colors.foreground, fontSize: 13, fontWeight: "600" }}>{title.trim()}</Text>
      ) : null}
      {loading ? (
        <Text style={{ color: theme.colors.foregroundMuted, fontSize: 12 }}>Rendering Mermaid…</Text>
      ) : null}
      {error !== null ? <ErrorLine message={`Mermaid: ${error}`} /> : null}
      {svg !== null ? (
        <View
          style={{
            width: "100%",
            borderRadius: 8,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.surface1,
            padding: 8,
            overflow: "hidden",
          }}
          accessibilityRole="image"
          accessibilityLabel={title?.trim() || "Mermaid diagram"}
        >
          {/* Mermaid sizes the SVG to its own max-width; center it instead of
              leaving a small state diagram pinned to the left of the panel. */}
          <div
            style={{ width: "100%", overflowX: "auto", textAlign: "center" }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        </View>
      ) : null}
      {(error !== null || loading) ? (
        <Text selectable style={{ color: theme.colors.foregroundMuted, fontFamily: "monospace", fontSize: 11.5 }}>
          {normalized.source}
        </Text>
      ) : null}
    </View>
  );
}

/**
 * Scene3D(meshes, title?, height?, ambient?, background?) — a small three.js
 * scene built from whitelisted primitive shapes. Drag orbits, wheel zooms,
 * double-click resets. No textures, URLs, scripts or custom shaders.
 */
export function Scene3D({ props }: { props: Props }) {
  const { theme } = useUiRuntime();
  const title = optionalText(props.title);
  const height = Math.max(180, Math.min(640, Math.round(finiteNumber(props.height) ?? 260)));
  const read = useMemo(
    () => readScene3D(props),
    [props.meshes, props.ambient, props.background],
  );
  const hostRef = useRef<View | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const label = title?.trim() || "Interactive 3D scene";

  useEffect(() => {
    if (read.scene === null) return;
    const host = hostRef.current as unknown as HTMLElement | null;
    if (!host) return;
    let cancelled = false;
    let dispose: (() => void) | null = null;
    setLoading(true);
    setError(null);
    void mountScene3D(host, read.scene, {
      height,
      dark: theme.mode === "dark",
      defaultColor: theme.colors.accent,
      label,
    })
      .then((cleanup) => {
        if (cancelled) {
          cleanup();
          return;
        }
        dispose = cleanup;
        setLoading(false);
      })
      .catch((cause: unknown) => {
        if (cancelled) return;
        setError(cause instanceof Error ? cause.message : String(cause));
        setLoading(false);
      });
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, [read.scene, height, theme.mode, theme.colors.accent, label]);

  if (read.scene === null) {
    return <ErrorLine message={read.problem ?? "Scene3D needs a meshes list"} />;
  }

  return (
    <View
      style={{
        borderRadius: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: theme.colors.border,
        backgroundColor: theme.colors.surface1,
        overflow: "hidden",
      }}
    >
      {title !== null && title.trim() !== "" ? (
        <View
          style={{
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderBottomWidth: StyleSheet.hairlineWidth,
            borderBottomColor: theme.colors.border,
          }}
        >
          <Text style={{ color: theme.colors.foreground, fontSize: 12.5, fontWeight: "600" }}>{title.trim()}</Text>
        </View>
      ) : null}
      <View ref={hostRef} style={{ width: "100%", height }} />
      <View style={{ paddingHorizontal: 12, paddingVertical: 7, flexDirection: "row", justifyContent: "space-between", gap: 8 }}>
        <Text style={{ color: theme.colors.foregroundMuted, fontSize: 11 }}>
          Drag to orbit · scroll to zoom · double-click to reset
        </Text>
        {read.skipped > 0 ? (
          <Text style={{ color: theme.colors.statusWarning, fontSize: 11 }}>skipped {read.skipped} mesh(es)</Text>
        ) : null}
      </View>
      {loading ? (
        <Text style={{ color: theme.colors.foregroundMuted, fontSize: 11.5, paddingHorizontal: 12, paddingBottom: 8 }}>
          Loading 3D…
        </Text>
      ) : null}
      {error !== null ? (
        <Text style={{ color: theme.colors.statusDanger, fontSize: 11.5, paddingHorizontal: 12, paddingBottom: 8 }}>
          Scene3D: {error}
        </Text>
      ) : null}
    </View>
  );
}

/**
 * Math(tex, display?) — KaTeX formula. `display: true` is a block equation,
 * otherwise inline-styled. The stylesheet (with WOFF2 fonts inlined) is added
 * once per document; `trust` stays false so no LaTeX command can emit HTML.
 */
export function MathBlock({ props }: { props: Props }) {
  const { theme } = useUiRuntime();
  const tex = text(props.tex).trim();
  const display = props.display === true;
  useEffect(() => {
    ensureKatexStyles();
  }, []);

  const result = useMemo(() => {
    if (tex === "") return { html: null as string | null, problem: "Math needs a tex expression" };
    try {
      const html = katex.renderToString(tex, {
        displayMode: display,
        throwOnError: true,
        strict: "ignore",
        trust: false,
        output: "htmlAndMathml",
      });
      return { html, problem: null as string | null };
    } catch (cause) {
      return { html: null, problem: cause instanceof Error ? cause.message : String(cause) };
    }
  }, [tex, display]);

  if (result.html === null) {
    return (
      <View style={{ gap: 4 }}>
        <ErrorLine message={`KaTeX: ${result.problem ?? "invalid formula"}`} />
        <Text selectable style={{ color: theme.colors.foregroundMuted, fontFamily: "monospace", fontSize: 11.5 }}>
          {tex}
        </Text>
      </View>
    );
  }

  return (
    <View style={{ alignItems: display ? "center" : "flex-start", maxWidth: "100%" }}>
      {React.createElement(display ? "div" : "span", {
        style: {
          color: theme.colors.foreground,
          fontSize: display ? 16 : 14,
          maxWidth: "100%",
          overflowX: display ? "auto" : "visible",
          overflowY: "hidden",
          paddingVertical: display ? 4 : 0,
        },
        dangerouslySetInnerHTML: { __html: result.html },
      })}
    </View>
  );
}
