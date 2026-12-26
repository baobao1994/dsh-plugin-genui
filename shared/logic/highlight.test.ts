import { describe, expect, it } from "vitest";
import { highlightCode, normalizeLanguage, type SyntaxKind, type SyntaxLine } from "./highlight";

function textOf(lines: readonly SyntaxLine[]): string {
  return lines.map((line) => line.tokens.map((token) => token.text).join("")).join("\n");
}

function kindsOf(lines: readonly SyntaxLine[]): Map<string, SyntaxKind> {
  const out = new Map<string, SyntaxKind>();
  for (const line of lines) for (const token of line.tokens) if (!out.has(token.text)) out.set(token.text, token.kind);
  return out;
}

describe("highlightCode", () => {
  it("normalizes common language aliases", () => {
    expect(normalizeLanguage("TypeScript")).toBe("typescript");
    expect(normalizeLanguage("language-ts")).toBe("typescript");
    expect(normalizeLanguage(".go")).toBe("go");
    expect(normalizeLanguage("yml")).toBe("yaml");
    expect(normalizeLanguage(null)).toBe("");
  });

  it("highlights Go keywords, functions, types, strings and comments", () => {
    const code = `func (c *permissionManager) LoadDataPermissionValues(ctx context.Context, instanceCode string) ([]time.Time, error) {
    now := time.Now()
    // 数据权限类型文本依据实例的数据权限类型
    dataPermissionType, err := c.getDataTypePermissionType(ctx, instanceCode)
    if err != nil {
        c.log.Warnf("getInstanceDataTypePermissionType err: %v", err)
    }
    return dataPermissionType, nil
}`;
    const lines = highlightCode(code, "go");
    const kinds = kindsOf(lines);
    expect(textOf(lines)).toBe(code);
    expect(kinds.get("func")).toBe("keyword");
    expect(kinds.get("if")).toBe("keyword");
    expect(kinds.get("return")).toBe("keyword");
    expect(kinds.get("nil")).toBe("literal");
    expect(kinds.get("LoadDataPermissionValues")).toBe("function");
    expect(kinds.get("getDataTypePermissionType")).toBe("function");
    expect(kinds.get("Warnf")).toBe("function");
    expect(kinds.get("Context")).toBe("type");
    expect(kinds.get("string")).toBe("type");
    expect(kinds.get("log")).toBe("property");
    expect(kinds.get('"getInstanceDataTypePermissionType err: %v"')).toBe("string");
    expect(kinds.get("// 数据权限类型文本依据实例的数据权限类型")).toBe("comment");
  });

  it("handles TypeScript operators, calls and template literals", () => {
    const code = "const send = async (id: string) => `job-${id}`;\n// retry\nfor (let i = 0; i < 3; i++) await send(i);";
    const lines = highlightCode(code, "ts");
    const kinds = kindsOf(lines);
    expect(textOf(lines)).toBe(code);
    expect(kinds.get("const")).toBe("keyword");
    expect(kinds.get("await")).toBe("keyword");
    expect(kinds.get("string")).toBe("type");
    expect(kinds.get("send")).toBe("function");
    expect(kinds.get("i")).not.toBe("number");
    expect(kinds.get("0")).toBe("number");
    expect(kinds.get("`job-${id}`")).toBe("string");
    expect(kinds.get("// retry")).toBe("comment");
    expect(kinds.get("+=")).toBeUndefined();
    expect(kinds.get("++")).toBe("operator");
  });

  it("highlights Python decorators, prefixed strings, types and comments", () => {
    const code = `@cache
def greet(name: str) -> str:
    # say hello
    return f"hello {name}"`;
    const lines = highlightCode(code, "python");
    const kinds = kindsOf(lines);
    expect(textOf(lines)).toBe(code);
    expect(kinds.get("@cache")).toBe("meta");
    expect(kinds.get("def")).toBe("keyword");
    expect(kinds.get("greet")).toBe("function");
    expect(kinds.get("str")).toBe("type");
    expect(kinds.get("return")).toBe("keyword");
    expect(kinds.get('f"hello {name}"')).toBe("string");
    expect(kinds.get("# say hello")).toBe("comment");
  });

  it("distinguishes JSON/YAML keys from string values and colours literals", () => {
    const json = '{"name": "demo", "count": 42, "enabled": true, "empty": null}';
    const jsonKinds = kindsOf(highlightCode(json, "json"));
    expect(jsonKinds.get('"name"')).toBe("property");
    expect(jsonKinds.get('"demo"')).toBe("string");
    expect(jsonKinds.get("42")).toBe("number");
    expect(jsonKinds.get("true")).toBe("literal");
    expect(jsonKinds.get("null")).toBe("literal");

    const yaml = "name: demo\nenabled: true\ncount: 42\n# disabled\n";
    const yamlLines = highlightCode(yaml, "yaml");
    const yamlKinds = kindsOf(yamlLines);
    expect(textOf(yamlLines)).toBe(yaml);
    expect(yamlKinds.get("name")).toBe("property");
    expect(yamlKinds.get("true")).toBe("literal");
    expect(yamlKinds.get("42")).toBe("number");
    expect(yamlKinds.get("# disabled")).toBe("comment");
  });

  it("highlights markup tags, attributes and strings", () => {
    const html = '<div class="card" data-id="42">Hello</div>';
    const lines = highlightCode(html, "html");
    const kinds = kindsOf(lines);
    expect(textOf(lines)).toBe(html);
    expect(kinds.get("<div")).toBe("tag");
    expect(kinds.get("class")).toBe("attribute");
    expect(kinds.get("data-id")).toBe("attribute");
    expect(kinds.get('"card"')).toBe("string");
    expect(kinds.get("</div")).toBe("tag");
  });

  it("supports SQL, shell and diff conventions", () => {
    const sql = "SELECT id, name FROM users WHERE active = true -- active only";
    const sqlKinds = kindsOf(highlightCode(sql, "sql"));
    expect(sqlKinds.get("SELECT")).toBe("keyword");
    expect(sqlKinds.get("FROM")).toBe("keyword");
    expect(sqlKinds.get("-- active only")).toBe("comment");
    expect(sqlKinds.get("true")).toBe("literal");

    const shell = 'export NODE_ENV=production\nif [ -f "$HOME/.env" ]; then echo $PATH; fi # ready';
    const shellKinds = kindsOf(highlightCode(shell, "bash"));
    expect(shellKinds.get("export")).toBe("function");
    expect(shellKinds.get("NODE_ENV")).toBe("variable");
    expect(shellKinds.get('"$HOME/.env"')).toBe("string");
    expect(shellKinds.get("$PATH")).toBe("variable");
    expect(shellKinds.get("then")).toBe("keyword");
    expect(shellKinds.get("# ready")).toBe("comment");

    const diff = "--- a/x\n+++ b/x\n@@ -1 +1 @@\n-old\n+new\n context";
    const diffLines = highlightCode(diff, "diff");
    expect(diffLines.map((l) => l.tokens[0]?.kind)).toEqual(["plain", "plain", "meta", "deleted", "inserted", "plain"]);
    expect(textOf(diffLines)).toBe(diff);
  });

  it("preserves every character, including malformed code and blank lines", () => {
    for (const [code, language] of [
      ["", "go"],
      ["const a = \"unterminated\n\nnext", "typescript"],
      ["/* never closed\nline two", "javascript"],
      ["a\r\nb", "text"],
      ["plain text with no language", undefined],
    ] as const) {
      const lines = highlightCode(code, language);
      expect(textOf(lines)).toBe(code);
    }
    const plain = highlightCode("one\ntwo", "txt");
    expect(plain.every((line) => line.tokens.every((token) => token.kind === "plain"))).toBe(true);
    const blank = highlightCode("a\n\nb", "typescript");
    expect(blank).toHaveLength(3);
    expect(blank[1]!.tokens).toEqual([]);
  });
});
