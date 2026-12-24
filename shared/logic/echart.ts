/**
 * Defensive normalization for ECharts `option` values that came from a model.
 *
 * The DSL evaluator only has JSON-like values, so there are no functions to
 * worry about — but a string can still carry HTML or a CSS `url()` probe and
 * reach ECharts' HTML tooltip innerHTML. We strip those strings, bound the
 * traversal, and force every tooltip to `renderMode: "richText"` (ECharts then
 * paints tooltip text on canvas instead of writing HTML).
 */

const MAX_DEPTH = 10;
const MAX_ENTRIES = 3000;
const MAX_ARRAY = 1000;
const MAX_STRING = 4000;

const DANGER_STRING = /<(?:\/?script|\/?iframe|\/?img|\/?svg|\/?video|\/?audio|\/?object|\/?embed|\/?source)\b|on[a-z]+\s*=|javascript:/i;

export interface EChartOptionResult {
  /** Sanitized root option object, or null when the input was not an object. */
  readonly option: Record<string, unknown> | null;
  readonly problem: string | null;
  /** True when the size budget cut something out of the option. */
  readonly truncated: boolean;
}

interface Budget {
  left: number;
  truncated: boolean;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function hardenTooltip(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(hardenTooltip);
  if (isPlainRecord(value)) return { ...value, renderMode: "richText" };
  return value;
}

function sanitize(value: unknown, depth: number, budget: Budget): unknown {
  if (budget.left <= 0) {
    budget.truncated = true;
    return undefined;
  }
  budget.left -= 1;
  if (depth > MAX_DEPTH) {
    budget.truncated = true;
    return undefined;
  }

  if (typeof value === "string") {
    if (DANGER_STRING.test(value) || /url\s*\(/i.test(value)) return undefined;
    if (value.length > MAX_STRING) {
      budget.truncated = true;
      return value.slice(0, MAX_STRING);
    }
    return value;
  }
  if (typeof value === "number") return Number.isFinite(value) ? value : undefined;
  if (typeof value === "boolean" || value === null) return value;
  if (typeof value !== "object") return undefined; // function / symbol / bigint / undefined

  if (Array.isArray(value)) {
    if (value.length > MAX_ARRAY) budget.truncated = true;
    const out: unknown[] = [];
    for (const item of value.slice(0, MAX_ARRAY)) {
      const clean = sanitize(item, depth + 1, budget);
      if (clean !== undefined) out.push(clean);
    }
    return out;
  }

  const out: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value)) {
    if (key === "__proto__" || key === "constructor" || key === "prototype") continue;
    const clean = sanitize(item, depth + 1, budget);
    if (clean === undefined) continue;
    out[key] = key === "tooltip" ? hardenTooltip(clean) : clean;
  }
  return out;
}

/** Sanitize an ECharts option tree and force richText (non-HTML) tooltips. */
export function sanitizeEChartOption(raw: unknown): EChartOptionResult {
  if (!isPlainRecord(raw)) {
    return { option: null, problem: "EChart needs an option object", truncated: false };
  }
  const budget: Budget = { left: MAX_ENTRIES, truncated: false };
  const clean = sanitize(raw, 0, budget);
  if (!isPlainRecord(clean)) {
    return { option: null, problem: "EChart option could not be normalized", truncated: budget.truncated };
  }
  return { option: clean, problem: null, truncated: budget.truncated };
}
