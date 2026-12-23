/**
 * Small source repairs for model-authored Mermaid. Models often write a bare
 * flowchart (`A[Start] --> B[End]`) and omit `flowchart TD`; Mermaid rejects
 * that, so add the header when the body is unmistakably a flowchart.
 */

const DECLARATIONS =
  /^(?:flowchart|graph|sequenceDiagram|classDiagram|classDiagram-v2|stateDiagram|stateDiagram-v2|erDiagram|gantt|pie|journey|timeline|mindmap|gitGraph|quadrantChart|requirementDiagram|C4Context|C4Container|C4Component|C4Dynamic|C4Deployment|zenuml|block-beta|sankey-beta|xychart-beta|architecture-beta)\b/i;

export interface MermaidSource {
  readonly source: string;
  /** True when a missing `flowchart TD` header was added. */
  readonly prefixed: boolean;
}

/** Trim, normalize newlines and add a flowchart header when one was omitted. */
export function normalizeMermaidSource(raw: unknown): MermaidSource {
  if (typeof raw !== "string") return { source: "", prefixed: false };
  const source = raw.replace(/\r\n?/g, "\n").trim();
  if (source === "") return { source: "", prefixed: false };

  const first = source
    .split("\n")
    .map((line) => line.trim())
    .find((line) => line !== "" && !line.startsWith("%%")) ?? "";
  if (DECLARATIONS.test(first)) return { source, prefixed: false };

  // No declaration: only guess the flowchart when the syntax is clearly one.
  const hasEdge = /(?:-->|==>|-\.->|-->>|--\s+[^\n]+\s+-->)/.test(source);
  const hasNode = /[\w"'-]+\s*(?:\[[^\]]+\]|\([^)]*\)|\{[^}]+\})/.test(source);
  if (hasEdge || hasNode) return { source: `flowchart TD\n${source}`, prefixed: true };
  return { source, prefixed: false };
}
