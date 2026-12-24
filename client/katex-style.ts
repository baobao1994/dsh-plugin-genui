import { KATEX_CSS } from "./katex-css.generated";

const STYLE_ID = "dsh-genui-katex-css";

/** Add KaTeX's stylesheet once per document; fonts are already data URIs in it. */
export function ensureKatexStyles(): void {
  if (typeof document === "undefined") return;
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = KATEX_CSS;
  document.head.appendChild(style);
}
