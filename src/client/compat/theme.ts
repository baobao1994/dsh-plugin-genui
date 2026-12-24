import { useEffect, useState } from "react";

export interface PluginThemeColors {
  readonly surface0: string;
  readonly surface1: string;
  readonly surface2: string;
  readonly border: string;
  readonly foreground: string;
  readonly foregroundMuted: string;
  readonly accent: string;
  readonly accentForeground: string;
  readonly statusSuccess: string;
  readonly statusWarning: string;
  readonly statusDanger: string;
}

export interface PluginTheme {
  readonly mode: "light" | "dark";
  readonly colors: PluginThemeColors;
}

/** Verbatim copy of Paseo's `lightTheme` palette. */
const LIGHT_PALETTE: PluginThemeColors = {
  surface0: "#ffffff",
  surface1: "#fafafa",
  surface2: "#f4f4f5",
  border: "#e4e4e7",
  foreground: "#1a1a1e",
  foregroundMuted: "#71717a",
  accent: "#20744A",
  accentForeground: "#ffffff",
  statusSuccess: "#3e704a",
  statusWarning: "#7b5d39",
  statusDanger: "#9d433b",
};

/** Verbatim copy of Paseo's `darkTheme` palette. */
const DARK_PALETTE: PluginThemeColors = {
  surface0: "#181B1A",
  surface1: "#1E2120",
  surface2: "#272A29",
  border: "#2F3534",
  foreground: "#fafafa",
  foregroundMuted: "#A1A5A4",
  accent: "#239956",
  accentForeground: "#ffffff",
  statusSuccess: "#6cb17b",
  statusWarning: "#c09664",
  statusDanger: "#d8847b",
};

function parseCssColorRgb(value: string): [number, number, number] | null {
  const s = value.trim();
  const hex = /^#([0-9a-f]{3,8})$/i.exec(s);
  if (hex) {
    const raw = hex[1]!;
    if (raw.length === 3 || raw.length === 4) {
      return [
        parseInt(raw[0]! + raw[0]!, 16),
        parseInt(raw[1]! + raw[1]!, 16),
        parseInt(raw[2]! + raw[2]!, 16),
      ];
    }
    if (raw.length === 6 || raw.length === 8) {
      return [
        parseInt(raw.slice(0, 2), 16),
        parseInt(raw.slice(2, 4), 16),
        parseInt(raw.slice(4, 6), 16),
      ];
    }
  }
  const rgb = /^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)/i.exec(s);
  if (rgb) {
    return [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])];
  }
  return null;
}

function isDarkColor(color: string): boolean | null {
  const rgb = parseCssColorRgb(color);
  if (!rgb) return null;
  const luminance = (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) / 255;
  return luminance < 0.5;
}

function detectDarkMode(): boolean {
  if (typeof document !== "undefined") {
    const elements = [document.documentElement, document.body].filter(
      (el): el is HTMLElement => Boolean(el),
    );

    // DSH stamps data-ds-dark-theme on <body> and scopes its --dsw-* tokens there.
    if (document.body?.hasAttribute("data-ds-dark-theme")) return true;

    const darkSignal = (el: HTMLElement): boolean => {
      if (el.hasAttribute("data-ds-dark-theme")) return true;
      const dataTheme = el.getAttribute("data-theme")?.toLowerCase() ?? "";
      if (dataTheme.includes("dark")) return true;
      const cls = (el.getAttribute("class") ?? "").toLowerCase();
      return /(^|\s)dark(-|\s|$)/.test(cls);
    };
    const lightSignal = (el: HTMLElement): boolean => {
      const dataTheme = el.getAttribute("data-theme")?.toLowerCase() ?? "";
      if (dataTheme.includes("light")) return true;
      const cls = (el.getAttribute("class") ?? "").toLowerCase();
      return /(^|\s)light(-|\s|$)/.test(cls);
    };

    if (elements.some(darkSignal)) return true;
    if (elements.some(lightSignal)) return false;

    if (typeof getComputedStyle === "function" && document.body) {
      const styles = getComputedStyle(document.body);
      const bg =
        styles.getPropertyValue("--dsw-alias-bg-base").trim() || styles.backgroundColor.trim();
      const dark = isDarkColor(bg);
      if (dark !== null) return dark;
    }
  }
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  return false;
}

export function resolveDshTheme(): PluginTheme {
  if (typeof document === "undefined") {
    return { mode: "light", colors: LIGHT_PALETTE };
  }
  const mode: "light" | "dark" = detectDarkMode() ? "dark" : "light";
  const fallback = mode === "dark" ? DARK_PALETTE : LIGHT_PALETTE;
  if (typeof getComputedStyle !== "function" || !document.body) {
    return { mode, colors: fallback };
  }
  try {
    const styles = getComputedStyle(document.body);
    return { mode, colors: withDshTokens(mode, (name) => styles.getPropertyValue(name)) };
  } catch {
    return { mode, colors: fallback };
  }
}

/**
 * Read the DSH design-platform tokens the host exposes (`--dsw-alias-*`) and
 * let them drive the surfaces, text, border and accent. Anything the host does
 * not define falls back to the original Paseo palette, so the component remains
 * usable in Paseo and in isolated tests. `status*` stays text-safe: DSH's
 * success/error primaries are icon-strength colors and too light for 12px
 * prose on a white card.
 */
export function withDshTokens(
  mode: "light" | "dark",
  read: (name: string) => string,
): PluginThemeColors {
  const base = mode === "dark" ? DARK_PALETTE : LIGHT_PALETTE;
  const pick = (name: string, fallback: string): string => {
    const value = read(name).trim();
    return value === "" ? fallback : value;
  };
  return {
    surface0: pick("--dsw-alias-bg-base", base.surface0),
    surface1: pick("--dsw-alias-bg-layer-1", base.surface1),
    surface2:
      mode === "dark"
        ? pick("--dsw-alias-bg-layer-2", base.surface2)
        : pick("--dsw-alias-card-fill", base.surface2),
    border: pick("--dsw-alias-border-l2", base.border),
    foreground: pick("--dsw-alias-label-primary", base.foreground),
    foregroundMuted: pick("--dsw-alias-label-secondary", base.foregroundMuted),
    accent: pick("--dsw-alias-button-primary-fill", base.accent),
    accentForeground: pick("--dsw-alias-label-primary-foreground", base.accentForeground),
    statusSuccess: base.statusSuccess,
    statusWarning: base.statusWarning,
    statusDanger: base.statusDanger,
  };
}

export function useDshTheme(): PluginTheme {
  const [theme, setTheme] = useState<PluginTheme>(() => resolveDshTheme());

  useEffect(() => {
    if (typeof document === "undefined") return;
    const refresh = () => setTheme(resolveDshTheme());
    refresh();

    const observer = new MutationObserver(() => {
      refresh();
    });
    const filter = ["class", "data-theme", "data-ds-dark-theme", "style"];
    observer.observe(document.documentElement, { attributes: true, attributeFilter: filter });
    if (document.body) {
      observer.observe(document.body, { attributes: true, attributeFilter: filter });
    }

    const mq = typeof window !== "undefined" && typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;
    mq?.addEventListener?.("change", refresh);

    return () => {
      observer.disconnect();
      mq?.removeEventListener?.("change", refresh);
    };
  }, []);

  return theme;
}
