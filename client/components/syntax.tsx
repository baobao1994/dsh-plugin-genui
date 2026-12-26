import type { PluginTheme } from "@getpaseo/plugin";
import React, { useMemo } from "react";
import { Text, type TextStyle } from "react-native";
import { highlightCode, type SyntaxKind, type SyntaxLine, type SyntaxToken } from "../../shared/logic/highlight";

const DARK_COLORS: Record<SyntaxKind, string> = {
  plain: "#E6E8EA",
  comment: "#83908D",
  keyword: "#D2A8FF",
  string: "#D7BA7D",
  number: "#F78C6C",
  literal: "#F78C6C",
  function: "#82AAFF",
  type: "#4EC9B0",
  property: "#9CDCFE",
  tag: "#F07178",
  attribute: "#FFCB6B",
  operator: "#89DDFF",
  punctuation: "#8F9896",
  meta: "#C792EA",
  variable: "#9CDCFE",
  inserted: "#8BD49C",
  deleted: "#F07178",
};

const LIGHT_COLORS: Record<SyntaxKind, string> = {
  plain: "#1F2937",
  comment: "#6B7280",
  keyword: "#7C3AED",
  string: "#A16207",
  number: "#C2410C",
  literal: "#C2410C",
  function: "#2563EB",
  type: "#0F766E",
  property: "#0369A1",
  tag: "#BE123C",
  attribute: "#A16207",
  operator: "#0E7490",
  punctuation: "#64748B",
  meta: "#7C3AED",
  variable: "#0369A1",
  inserted: "#15803D",
  deleted: "#BE123C",
};

const SYNTAX_EMPHASIS: Partial<Record<SyntaxKind, TextStyle>> = {
  comment: { fontStyle: "italic" },
  keyword: { fontWeight: "600" },
  function: { fontWeight: "500" },
  type: { fontWeight: "500" },
  meta: { fontWeight: "500" },
};

/** Colours for one theme; semantic tokens stand out while punctuation stays quiet. */
export function syntaxPalette(theme: PluginTheme): Record<SyntaxKind, TextStyle> {
  const source = theme.mode === "dark" ? DARK_COLORS : LIGHT_COLORS;
  const palette = {} as Record<SyntaxKind, TextStyle>;
  for (const kind of Object.keys(source) as SyntaxKind[]) {
    palette[kind] = {
      color: kind === "plain" ? theme.colors.foreground : source[kind],
      ...SYNTAX_EMPHASIS[kind],
    };
  }
  return palette;
}

export function useSyntaxPalette(theme: PluginTheme): Record<SyntaxKind, TextStyle> {
  return useMemo(() => syntaxPalette(theme), [theme]);
}

function syntaxTokenStyle(palette: Record<SyntaxKind, TextStyle>, kind: SyntaxKind): TextStyle {
  return {
    ...palette[kind],
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
  } as unknown as TextStyle;
}

/**
 * A highlighted code block as one selectable text node. Code blocks wrap inside
 * their card instead of scrolling sideways; indentation and line breaks stay
 * intact, and long unbroken tokens break at the edge.
 */
export function HighlightedCode({
  code,
  language,
  theme,
}: {
  code: string;
  language?: string | null;
  theme: PluginTheme;
}) {
  const lines = useMemo(() => highlightCode(code, language), [code, language]);
  const palette = useSyntaxPalette(theme);
  return (
    <Text
      selectable
      style={{
        color: theme.colors.foreground,
        fontFamily: "monospace",
        fontSize: 12,
        lineHeight: 18,
        whiteSpace: "pre-wrap",
        overflowWrap: "anywhere",
      }}
    >
      {lines.map((line, lineIndex) => (
        <React.Fragment key={lineIndex}>
          {lineIndex > 0 ? "\n" : null}
          {line.tokens.map((token, tokenIndex) => (
            <Text key={tokenIndex} style={syntaxTokenStyle(palette, token.kind)}>
              {token.text}
            </Text>
          ))}
        </React.Fragment>
      ))}
    </Text>
  );
}

/** One highlighted source line for line-numbered Snippet rows. */
export function HighlightedLine({
  line,
  palette,
  style,
}: {
  line: SyntaxLine;
  palette: Record<SyntaxKind, TextStyle>;
  style?: TextStyle;
}) {
  const base: TextStyle = {
    color: palette.plain.color,
    fontFamily: "monospace",
    fontSize: 12,
    lineHeight: 18,
    whiteSpace: "pre-wrap",
    overflowWrap: "anywhere",
    flex: 1,
    minWidth: 0,
    ...(style ?? {}),
  } as unknown as TextStyle;
  return (
    <Text selectable style={base}>
      {line.tokens.length === 0 ? (
        " "
      ) : (
        line.tokens.map((token: SyntaxToken, index: number) => (
          <Text key={index} style={syntaxTokenStyle(palette, token.kind)}>
            {token.text}
          </Text>
        ))
      )}
    </Text>
  );
}
