/**
 * Small, dependency-free syntax highlighter for the inline code widgets.
 *
 * It is intentionally a lexer rather than a parser: comments, strings, numbers
 * and identifiers are found in order, then identifiers get a semantic kind from
 * their neighbours (declaration keywords, call parentheses, member access and
 * `key:`/`key=` positions). Every character of the input survives, so line
 * numbers and copy-to-clipboard stay exact even for malformed code.
 */

export type SyntaxKind =
  | "plain"
  | "comment"
  | "keyword"
  | "string"
  | "number"
  | "literal"
  | "function"
  | "type"
  | "property"
  | "tag"
  | "attribute"
  | "operator"
  | "punctuation"
  | "meta"
  | "variable"
  | "inserted"
  | "deleted";

export interface SyntaxToken {
  readonly kind: SyntaxKind;
  readonly text: string;
}

export interface SyntaxLine {
  readonly tokens: readonly SyntaxToken[];
}

type RawRank = SyntaxKind | "ws" | "identifier";
interface RawToken {
  kind: RawRank;
  text: string;
}

interface LanguageConfig {
  readonly id: string;
  readonly keywords: ReadonlySet<string>;
  readonly literals: ReadonlySet<string>;
  readonly types: ReadonlySet<string>;
  readonly functions: ReadonlySet<string>;
  readonly lineComments: readonly string[];
  readonly blockComments: readonly (readonly [string, string])[];
  readonly quoteChars: string;
  readonly tripleQuotes: boolean;
  readonly prefixedStrings: boolean;
  readonly decorators: boolean;
  readonly preprocessor: boolean;
  readonly dollarVars: boolean;
  readonly caseInsensitive: boolean;
  readonly colonKeys: boolean;
  readonly equalsKeys: boolean;
  readonly upperTypes: boolean;
  readonly css: boolean;
}

const syntaxWords = (list: string): ReadonlySet<string> => new Set(list.trim().split(/\s+/).filter(Boolean));
const NO_WORDS: ReadonlySet<string> = new Set();

// Keep helpers in a closure: the client bundle flattens modules, and top-level
// names such as `lex`, `words` or `plainLines` would otherwise collide with
// vendored diagram/chart engines and churn unrelated parts of dist/client.js.
const syntaxEngine = (() => {
const ALIASES: Readonly<Record<string, string>> = {
  ts: "typescript",
  tsx: "tsx",
  js: "javascript",
  jsx: "jsx",
  mjs: "javascript",
  cjs: "javascript",
  mts: "typescript",
  cts: "typescript",
  py: "python",
  rb: "ruby",
  rs: "rust",
  go: "go",
  golang: "go",
  kt: "kotlin",
  kts: "kotlin",
  cs: "csharp",
  "c#": "csharp",
  "c++": "cpp",
  cc: "cpp",
  cxx: "cpp",
  hpp: "cpp",
  h: "c",
  m: "objective-c",
  "obj-c": "objective-c",
  sh: "bash",
  zsh: "bash",
  shell: "bash",
  ps1: "powershell",
  fish: "fish",
  yml: "yaml",
  jsonl: "json",
  ndjson: "json",
  md: "markdown",
  mdx: "markdown",
  gql: "graphql",
  proto: "protobuf",
  patch: "diff",
  htm: "html",
  dockerfile: "dockerfile",
};

/** Normalize `TypeScript`, `language-ts`, `.go` and aliases to one id. */
function normalizeLanguage(language: string | null | undefined): string {
  let id = (language ?? "").trim().toLowerCase();
  id = id.replace(/^language-/, "").replace(/^\./, "");
  return ALIASES[id] ?? id;
}

const JS_KEYWORDS = syntaxWords(`
  as async await break case catch class const continue debugger default delete do else enum export extends
  finally for from function get if implements import in instanceof interface let new of package private
  protected public readonly return satisfies set static super switch this throw try type typeof var void
  while with yield keyof infer declare module namespace abstract override accessor using asserts
`);
const JS_LITERALS = syntaxWords("true false null undefined NaN Infinity");
const JS_TYPES = syntaxWords("any unknown never void object bigint symbol boolean number string");

const GO_KEYWORDS = syntaxWords(`
  break default func interface select case defer go map struct chan else goto package switch const
  fallthrough if range type continue for import return var
`);
const GO_LITERALS = syntaxWords("true false nil iota");
const GO_TYPES = syntaxWords(`
  bool byte complex64 complex128 error float32 float64 int int8 int16 int32 int64 rune string uint
  uint8 uint16 uint32 uint64 uintptr any comparable
`);

const RUST_KEYWORDS = syntaxWords(`
  as async await break const continue crate dyn else enum extern fn for if impl in let loop match mod
  move mut pub ref return self static struct super trait type unsafe use where while yield union
`);
const RUST_LITERALS = syntaxWords("true false");
const RUST_TYPES = syntaxWords(`
  i8 i16 i32 i64 i128 isize u8 u16 u32 u64 u128 usize f32 f64 bool char str
`);

const C_KEYWORDS = syntaxWords(`
  auto break case const continue default do else enum extern for goto if inline register restrict return
  short signed sizeof static struct switch typedef union unsigned volatile while alignas alignof
  class namespace template typename using virtual public private protected friend operator new delete
  try catch constexpr consteval constinit decltype noexcept static_cast dynamic_cast reinterpret_cast
  const_cast thread_local concept requires co_await co_return co_yield import module export
`);
const C_LITERALS = syntaxWords("true false nullptr NULL");
const C_TYPES = syntaxWords(`
  bool char char8_t char16_t char32_t double float int long short signed unsigned void wchar_t
  size_t ssize_t int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t intptr_t uintptr_t
  string vector map set unordered_map unique_ptr shared_ptr optional variant
`);

const JAVA_KEYWORDS = syntaxWords(`
  abstract assert break case catch class const continue default do else enum extends final finally for
  goto if implements import instanceof interface native new package private protected public record
  return sealed permits static strictfp super switch synchronized this throw throws transient try var
  void volatile while yield non-sealed
`);
const JAVA_LITERALS = syntaxWords("true false null");
const JAVA_TYPES = syntaxWords("boolean byte char double float int long short void String Object Integer Long Double Boolean Character");

const KOTLIN_KEYWORDS = syntaxWords(`
  actual abstract annotation as break by catch class companion const constructor continue crossinline
  data delegate do dynamic else enum expect external final finally for fun get if import in infix init
  inline inner interface internal is lateinit noinline object open operator out override package param
  private property protected public receiver reified return sealed set setparam super suspend tailrec
  this throw try typealias typeof val var vararg when where while
`);
const KOTLIN_LITERALS = syntaxWords("true false null");
const KOTLIN_TYPES = syntaxWords("Int Long Double Float Boolean String Char Unit Any Nothing Byte Short");

const CSHARP_KEYWORDS = syntaxWords(`
  abstract as async await base break case catch checked class const continue default delegate do else
  enum event explicit extern finally fixed for foreach goto if implicit in interface internal is lock
  namespace new operator out override params private protected public readonly record ref return sealed
  sizeof stackalloc static struct switch this throw try typeof unchecked unsafe using virtual void
  volatile while yield var dynamic get set init required file with
`);
const CSHARP_LITERALS = syntaxWords("true false null");
const CSHARP_TYPES = syntaxWords("bool byte char decimal double float int long object sbyte short string uint ulong ushort void");

const SWIFT_KEYWORDS = syntaxWords(`
  associatedtype class deinit enum extension fileprivate func import init inout internal let open
  operator private precedencegroup protocol public rethrows static struct subscript typealias var break
  case continue default defer do else fallthrough for guard if in repeat return throw switch where while
  as catch false is nil super self Self throw throws true try async await some any
`);
const SWIFT_LITERALS = syntaxWords("true false nil");
const SWIFT_TYPES = syntaxWords("Int Int8 Int16 Int32 Int64 UInt UInt8 UInt16 UInt32 UInt64 Double Float Float32 Float64 Bool String Character Void Array Dictionary Set Optional");

const PY_KEYWORDS = syntaxWords(`
  and as assert async await break class continue def del elif else except finally for from global if
  import in is lambda nonlocal not or pass raise return try while with yield match case
`);
const PY_LITERALS = syntaxWords("True False None NotImplemented Ellipsis self cls");
const PY_TYPES = syntaxWords("int float complex str bool bytes bytearray list dict set frozenset tuple object type memoryview");
const PY_FUNCTIONS = syntaxWords(`
  print len range open input zip map filter sum min max abs round sorted reversed enumerate any all
  isinstance issubclass hasattr getattr setattr super property staticmethod classmethod next iter ord
  chr repr format hex bin oct pow divmod id hash callable eval exec compile dir vars locals globals help
`);

const SH_KEYWORDS = syntaxWords(`
  if then else elif fi case esac for select while until do done in function time coproc
`);
const SH_LITERALS = syntaxWords("true false");
const SH_FUNCTIONS = syntaxWords(`
  echo printf read cd pwd export unset set declare typeset local readonly source alias unalias eval exec
  exit return shift break continue test trap kill wait jobs bg fg disown umask ulimit getopts hash type
  command builtin let printenv env
`);

const SQL_KEYWORDS = syntaxWords(`
  add all alter analyze and any as asc authorization between both by case cast check collate column
  commit constraint create cross current_date current_time current_timestamp current_user database
  default deferrable delete desc distinct do drop else end except exists explain false fetch for foreign
  from full grant group having in initially inner insert intersect into is join lateral left like limit
  natural not null offset on only or order outer over partition primary references returning right
  rollback schema select set some table temporary then to transaction trigger true union unique update
  user using values view when where window with
`);
const SQL_LITERALS = syntaxWords("true false null unknown");
const SQL_TYPES = syntaxWords("bigint binary boolean bytea char character date decimal double float int integer interval json jsonb numeric real smallint text time timestamp uuid varchar");

const RUBY_KEYWORDS = syntaxWords(`
  BEGIN END alias and begin break case class def defined? do else elsif end ensure false for if in module
  next nil not or redo rescue retry return self super then true undef unless until when while yield
`);
const RUBY_LITERALS = syntaxWords("true false nil self");
const PHP_KEYWORDS = syntaxWords(`
  abstract and array as break callable case catch class clone const continue declare default do echo else
  elseif empty enddeclare endfor endforeach endif endswitch endwhile eval exit extends final finally fn
  for foreach function global goto if implements include include_once instanceof insteadof interface isset
  list match namespace new or print private protected public readonly require require_once return static
  switch throw trait try unset use var while xor yield
`);
const PHP_LITERALS = syntaxWords("true false null TRUE FALSE NULL");
const LUA_KEYWORDS = syntaxWords("and break do else elseif end false for function goto if in local nil not or repeat return then true until while");
const LUA_LITERALS = syntaxWords("true false nil");

const POWERSHELL_KEYWORDS = syntaxWords(`
  begin break catch class continue data define do dynamicparam else elseif end enum exit filter finally for
  foreach from function if in param process return static switch throw trap try until using var while workflow
`);
const POWERSHELL_LITERALS = syntaxWords("$true $false $null true false null");
const GENERIC_KEYWORDS = syntaxWords("if else for while return function class new import export const let var true false null");

const PLAIN_LANGUAGES = new Set([
  "text", "txt", "plain", "plaintext", "log", "csv", "tsv", "markdown", "mdx",
]);

/** Split a stream of coloured tokens into source lines, preserving every character. */
function toLines(tokens: readonly SyntaxToken[]): SyntaxLine[] {
  const lines: SyntaxToken[][] = [[]];
  for (const token of tokens) {
    if (!token.text) continue;
    const parts = token.text.split("\n");
    for (let i = 0; i < parts.length; i++) {
      if (i > 0) lines.push([]);
      const part = parts[i]!;
      if (part.length === 0) continue;
      const current = lines[lines.length - 1]!;
      const previous = current[current.length - 1];
      if (previous && previous.kind === token.kind) {
        current[current.length - 1] = { kind: token.kind, text: previous.text + part };
      } else {
        current.push({ kind: token.kind, text: part });
      }
    }
  }
  return lines.map((line) => ({ tokens: line }));
}

function plainLines(code: string): SyntaxLine[] {
  return code.split("\n").map((line) => ({ tokens: line.length > 0 ? [{ kind: "plain" as const, text: line }] : [] }));
}

function diffLines(code: string): SyntaxLine[] {
  return code.split("\n").map((line) => {
    const kind: SyntaxKind = line.startsWith("@@")
      ? "meta"
      : line.startsWith("+") && !line.startsWith("+++")
        ? "inserted"
        : line.startsWith("-") && !line.startsWith("---")
          ? "deleted"
          : "plain";
    return { tokens: line.length > 0 ? [{ kind, text: line }] : [] };
  });
}

function configFor(id: string): LanguageConfig {
  const base = {
    id,
    keywords: NO_WORDS,
    literals: NO_WORDS,
    types: NO_WORDS,
    functions: NO_WORDS,
    lineComments: ["//"] as readonly string[],
    blockComments: [["/*", "*/"]] as readonly (readonly [string, string])[],
    quoteChars: "\"'`",
    tripleQuotes: false,
    prefixedStrings: false,
    decorators: false,
    preprocessor: false,
    dollarVars: false,
    caseInsensitive: false,
    colonKeys: false,
    equalsKeys: false,
    upperTypes: false,
    css: false,
  };

  switch (id) {
    case "typescript":
    case "tsx":
      return { ...base, keywords: JS_KEYWORDS, literals: JS_LITERALS, types: JS_TYPES, decorators: true, upperTypes: true, colonKeys: true };
    case "javascript":
    case "jsx":
      return { ...base, keywords: JS_KEYWORDS, literals: JS_LITERALS, types: JS_TYPES, decorators: true, upperTypes: true, colonKeys: true };
    case "go":
      return { ...base, keywords: GO_KEYWORDS, literals: GO_LITERALS, types: GO_TYPES, upperTypes: true, colonKeys: true };
    case "rust":
      return { ...base, keywords: RUST_KEYWORDS, literals: RUST_LITERALS, types: RUST_TYPES, upperTypes: true, colonKeys: true };
    case "c":
    case "cpp":
    case "objective-c":
      return { ...base, keywords: C_KEYWORDS, literals: C_LITERALS, types: C_TYPES, preprocessor: true, upperTypes: true, colonKeys: true };
    case "java":
      return { ...base, keywords: JAVA_KEYWORDS, literals: JAVA_LITERALS, types: JAVA_TYPES, decorators: true, upperTypes: true, colonKeys: true };
    case "kotlin":
      return { ...base, keywords: KOTLIN_KEYWORDS, literals: KOTLIN_LITERALS, types: KOTLIN_TYPES, decorators: true, upperTypes: true, colonKeys: true };
    case "csharp":
      return { ...base, keywords: CSHARP_KEYWORDS, literals: CSHARP_LITERALS, types: CSHARP_TYPES, upperTypes: true, colonKeys: true };
    case "swift":
      return { ...base, keywords: SWIFT_KEYWORDS, literals: SWIFT_LITERALS, types: SWIFT_TYPES, decorators: true, upperTypes: true, colonKeys: true };
    case "python":
      return { ...base, keywords: PY_KEYWORDS, literals: PY_LITERALS, types: PY_TYPES, functions: PY_FUNCTIONS, lineComments: ["#"], blockComments: [], quoteChars: "\"'", tripleQuotes: true, prefixedStrings: true, decorators: true, upperTypes: true, colonKeys: true };
    case "bash":
    case "fish":
      return { ...base, keywords: SH_KEYWORDS, literals: SH_LITERALS, functions: SH_FUNCTIONS, lineComments: ["#"], blockComments: [], quoteChars: "\"'`", dollarVars: true };
    case "powershell":
      return { ...base, keywords: POWERSHELL_KEYWORDS, literals: POWERSHELL_LITERALS, lineComments: ["#"], blockComments: [["<#", "#>"]], quoteChars: "\"'`", dollarVars: true };
    case "sql":
      return { ...base, keywords: SQL_KEYWORDS, literals: SQL_LITERALS, types: SQL_TYPES, lineComments: ["--"], quoteChars: "'\"", caseInsensitive: true };
    case "json":
      return { ...base, literals: syntaxWords("true false null"), lineComments: [], blockComments: [], quoteChars: "\"", colonKeys: true };
    case "jsonc":
      return { ...base, literals: syntaxWords("true false null"), quoteChars: "\"", colonKeys: true };
    case "yaml":
      return { ...base, literals: syntaxWords("true false null yes no on off ~"), lineComments: ["#"], blockComments: [], quoteChars: "\"'", caseInsensitive: true, colonKeys: true };
    case "toml":
      return { ...base, literals: syntaxWords("true false"), lineComments: ["#"], blockComments: [], quoteChars: "\"'", equalsKeys: true };
    case "ini":
      return { ...base, literals: syntaxWords("true false"), lineComments: ["#", ";"], blockComments: [], quoteChars: "\"'", equalsKeys: true };
    case "css":
    case "scss":
    case "less":
      return { ...base, lineComments: id === "scss" || id === "less" ? ["//"] : [], decorators: true, colonKeys: true, css: true };
    case "ruby":
      return { ...base, keywords: RUBY_KEYWORDS, literals: RUBY_LITERALS, lineComments: ["#"], blockComments: [], quoteChars: "\"'`", upperTypes: true };
    case "php":
      return { ...base, keywords: PHP_KEYWORDS, literals: PHP_LITERALS, lineComments: ["//", "#"], dollarVars: true, upperTypes: true, colonKeys: true };
    case "lua":
      return { ...base, keywords: LUA_KEYWORDS, literals: LUA_LITERALS, lineComments: ["--"], blockComments: [["--[[", "]]"]], quoteChars: "\"'" };
    case "dockerfile":
      return { ...base, keywords: syntaxWords("FROM RUN CMD COPY ADD ENV ARG WORKDIR ENTRYPOINT EXPOSE VOLUME USER LABEL HEALTHCHECK SHELL ONBUILD STOPSIGNAL"), lineComments: ["#"], blockComments: [], quoteChars: "\"'", dollarVars: true, caseInsensitive: true };
    case "makefile":
      return { ...base, keywords: syntaxWords("ifeq ifneq ifdef ifndef else endif include export unexport override define endef"), lineComments: ["#"], blockComments: [], quoteChars: "\"'", dollarVars: true };
    case "graphql":
      return { ...base, keywords: syntaxWords("query mutation subscription fragment on type interface union enum input scalar schema directive extend implements repeatable"), lineComments: ["#"], blockComments: [], quoteChars: "\"" };
    case "protobuf":
      return { ...base, keywords: syntaxWords("syntax package import option message enum service rpc returns repeated optional required oneof map reserved extend extensions to max stream"), literals: syntaxWords("true false"), lineComments: ["//"], quoteChars: "\"'", upperTypes: true, colonKeys: true };
    case "scala":
    case "dart":
    case "zig":
    case "elixir":
    case "erlang":
    case "haskell":
    case "clojure":
    case "julia":
    case "r":
    case "perl":
      return { ...base, keywords: GENERIC_KEYWORDS, upperTypes: true, colonKeys: true };
    default:
      return { ...base, keywords: NO_WORDS, upperTypes: false };
  }
}

function isIdentifierStart(ch: string): boolean {
  return /[\p{L}_$]/u.test(ch);
}
function isIdentifierPart(ch: string): boolean {
  return /[\p{L}\p{N}_$]/u.test(ch);
}

const IDENT_RE = /^[\p{L}_$][\p{L}\p{N}_$]*/u;
const NUMBER_RE = /^(?:0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|(?:\d[\d_]*(?:\.[\d_]*)?|\.[\d_]+)(?:[eE][+-]?\d+)?)(?:[a-zA-Z%]+)?/;
const OPERATOR_CHARS = new Set("+-*/%=<>!&|^~?");
const PUNCTUATION_CHARS = new Set("()[]{}.,;:");

function scanString(code: string, start: number, quoteStart: number, quote: string, triple: boolean, rawBacktick: boolean): number {
  const len = code.length;
  if (triple) {
    const delimiter = quote.repeat(3);
    const close = code.indexOf(delimiter, quoteStart + 3);
    return close < 0 ? len : close + 3;
  }
  let i = quoteStart + 1;
  while (i < len) {
    const ch = code[i]!;
    if (ch === "\\" && !(quote === "`" && rawBacktick)) {
      i += 2;
      continue;
    }
    if (ch === quote) return i + 1;
    if (ch === "\n" && quote !== "`") return i;
    i++;
  }
  return len;
}

function lex(code: string, cfg: LanguageConfig): RawToken[] {
  const out: RawToken[] = [];
  const len = code.length;
  const push = (kind: RawRank, text: string): void => {
    if (text.length === 0) return;
    out.push({ kind, text });
  };
  let i = 0;
  while (i < len) {
    const ch = code[i]!;

    if (/\s/.test(ch)) {
      let j = i + 1;
      while (j < len && /\s/.test(code[j]!)) j++;
      push("ws", code.slice(i, j));
      i = j;
      continue;
    }

    let matched = false;
    for (const [open, close] of cfg.blockComments) {
      if (code.startsWith(open, i)) {
        const end = code.indexOf(close, i + open.length);
        const stop = end < 0 ? len : end + close.length;
        push("comment", code.slice(i, stop));
        i = stop;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    for (const prefix of cfg.lineComments) {
      if (code.startsWith(prefix, i)) {
        const end = code.indexOf("\n", i + prefix.length);
        const stop = end < 0 ? len : end;
        push("comment", code.slice(i, stop));
        i = stop;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    if (cfg.preprocessor && ch === "#") {
      const lineStart = code.lastIndexOf("\n", i - 1) + 1;
      if (/^[ \t]*$/.test(code.slice(lineStart, i))) {
        const m = /^#[ \t]*[A-Za-z_][A-Za-z0-9_]*/.exec(code.slice(i));
        if (m) {
          push("meta", m[0]);
          i += m[0].length;
          continue;
        }
      }
    }

    if (cfg.css && ch === "#") {
      const m = /^#[0-9a-fA-F]{3,8}(?![0-9a-fA-F])/.exec(code.slice(i));
      if (m) {
        push("number", m[0]);
        i += m[0].length;
        continue;
      }
    }

    if (cfg.dollarVars && ch === "$") {
      if (code.startsWith("${", i)) {
        let depth = 0;
        let j = i + 1;
        while (j < len) {
          if (code[j] === "{") depth++;
          else if (code[j] === "}") {
            depth--;
            if (depth === 0) {
              j++;
              break;
            }
          }
          j++;
        }
        push("variable", code.slice(i, j));
        i = j;
        continue;
      }
      const m = /^\$(?:[A-Za-z_][A-Za-z0-9_]*|[0-9@#?$!*_-])/.exec(code.slice(i));
      if (m) {
        push("variable", m[0]);
        i += m[0].length;
        continue;
      }
    }

    if (cfg.decorators && ch === "@") {
      const m = /^@[\p{L}_$][\p{L}\p{N}_$.]*/u.exec(code.slice(i));
      if (m) {
        push("meta", m[0]);
        i += m[0].length;
        continue;
      }
    }

    if (cfg.prefixedStrings && /[rRbBuUfF]/.test(ch)) {
      const m = /^(?:[rR][bBfF]?|[bBfFuU]|[bB][rR]?|[fF][rR]?)(?=["'])/.exec(code.slice(i));
      if (m) {
        const quoteStart = i + m[0].length;
        const quote = code[quoteStart]!;
        const triple = cfg.tripleQuotes && code.startsWith(quote.repeat(3), quoteStart);
        const stop = scanString(code, i, quoteStart, quote, triple, false);
        push("string", code.slice(i, stop));
        i = stop;
        continue;
      }
    }

    if (cfg.quoteChars.includes(ch)) {
      const triple = cfg.tripleQuotes && code.startsWith(ch.repeat(3), i);
      const stop = scanString(code, i, i, ch, triple, cfg.id === "go");
      push("string", code.slice(i, stop));
      i = stop;
      continue;
    }

    if (/[0-9]/.test(ch) || (ch === "." && /[0-9]/.test(code[i + 1] ?? "") && (i === 0 || !isIdentifierPart(code[i - 1]!)))) {
      const m = NUMBER_RE.exec(code.slice(i));
      if (m) {
        push("number", m[0]);
        i += m[0].length;
        continue;
      }
    }

    if (isIdentifierStart(ch)) {
      const m = IDENT_RE.exec(code.slice(i))!;
      push("identifier", m[0]);
      i += m[0].length;
      continue;
    }

    if (OPERATOR_CHARS.has(ch) || (ch === ":" && code[i + 1] === "=")) {
      let j = i + 1;
      while (j < len) {
        const next = code[j]!;
        if (OPERATOR_CHARS.has(next) || (next === ":" && code[j + 1] === "=")) j++;
        else break;
      }
      push("operator", code.slice(i, j));
      i = j;
      continue;
    }

    if (PUNCTUATION_CHARS.has(ch)) {
      push("punctuation", ch);
      i++;
      continue;
    }

    push("punctuation", ch);
    i++;
  }
  return out;
}

function scanMarkup(code: string): RawToken[] {
  const out: RawToken[] = [];
  const re = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\/?[A-Za-z][\w:.-]*|\s+[A-Za-z_:][\w:.-]*(?=\s*=)|"[^"]*"|'[^']*'|&(?:[A-Za-z][A-Za-z0-9]+|#\d+|#x[0-9A-Fa-f]+);|\/?>/g;
  let last = 0;
  let match: RegExpExecArray | null;
  const push = (kind: RawRank, text: string): void => {
    if (text.length > 0) out.push({ kind, text });
  };
  while ((match = re.exec(code)) !== null) {
    push("plain", code.slice(last, match.index));
    const text = match[0];
    if (text.startsWith("<!--") || text.startsWith("<![CDATA[")) push("comment", text);
    else if (/^<\/?[A-Za-z]/.test(text)) push("tag", text);
    else if (/^\s/.test(text)) {
      const ws = /^\s+/.exec(text)![0];
      push("ws", ws);
      push("attribute", text.slice(ws.length));
    } else if (text.startsWith("\"") || text.startsWith("'")) push("string", text);
    else if (text.startsWith("&")) push("meta", text);
    else push("punctuation", text);
    last = match.index + text.length;
  }
  push("plain", code.slice(last));
  return out;
}

const DECLARATION_WORDS = new Set([
  "class", "interface", "type", "enum", "struct", "trait", "protocol", "namespace", "extends", "implements",
  "new", "instanceof", "as", "where", "in",
]);

function classify(raw: RawToken[], cfg: LanguageConfig): SyntaxToken[] {
  const out: SyntaxToken[] = [];
  const significant = (index: number, delta: -1 | 1): RawToken | undefined => {
    for (let i = index + delta; i >= 0 && i < raw.length; i += delta) {
      const token = raw[i]!;
      if (token.kind === "ws" || token.kind === "comment") continue;
      return token;
    }
    return undefined;
  };

  for (let index = 0; index < raw.length; index++) {
    const token = raw[index]!;
    let kind: SyntaxKind;
    if (token.kind === "ws") {
      kind = "plain";
    } else if (token.kind === "identifier") {
      const lookup = cfg.caseInsensitive ? token.text.toLowerCase() : token.text;
      const prev = significant(index, -1);
      const next = significant(index, 1);
      if (cfg.literals.has(lookup)) kind = "literal";
      else if (cfg.keywords.has(lookup)) kind = "keyword";
      else if (cfg.types.has(lookup)) kind = "type";
      else if (cfg.functions.has(lookup)) kind = "function";
      else if (next && next.text === "(" && next.kind === "punctuation") kind = "function";
      else if (next && next.kind === "operator" && next.text === "!" && cfg.id === "rust") kind = "function";
      else if (prev && prev.kind === "identifier" && DECLARATION_WORDS.has(prev.text.toLowerCase()) && !cfg.types.has(token.text)) kind = "type";
      else if (prev && (prev.text === "." || prev.text === "?.")) {
        kind = cfg.upperTypes && /^[A-Z]/.test(token.text) ? "type" : "property";
      } else if (cfg.colonKeys && next && next.kind === "punctuation" && next.text === ":") kind = "property";
      else if (cfg.equalsKeys && next && next.kind === "operator" && next.text === "=") kind = "property";
      else if (cfg.upperTypes && /^[A-Z]/.test(token.text)) kind = "type";
      else if (cfg.dollarVars && /^[A-Z_][A-Z0-9_]*$/.test(token.text)) kind = "variable";
      else kind = "plain";
    } else if (token.kind === "string") {
      const next = significant(index, 1);
      kind = cfg.colonKeys && next && next.kind === "punctuation" && next.text === ":" ? "property" : "string";
    } else {
      kind = token.kind;
    }
    const previous = out[out.length - 1];
    if (previous && previous.kind === kind) {
      out[out.length - 1] = { kind, text: previous.text + token.text };
    } else {
      out.push({ kind, text: token.text });
    }
  }
  return out;
}

/**
 * Highlight code into lines of coloured tokens. The concatenated token text is
 * always identical to the original code, including whitespace and newlines.
 */
function highlightCode(code: string, language?: string | null): SyntaxLine[] {
  if (code.length === 0) return [{ tokens: [] }];
  // Guards against pathological generated blobs: plain text is still readable.
  if (code.length > 200_000) return plainLines(code);
  const id = normalizeLanguage(language);
  if (id === "diff") return diffLines(code);
  if (PLAIN_LANGUAGES.has(id)) return plainLines(code);
  if (id === "html" || id === "xml" || id === "vue" || id === "svelte" || id === "astro") {
    return toLines(classify(scanMarkup(code), configFor(id)));
  }
  const cfg = configFor(id);
  return toLines(classify(lex(code, cfg), cfg));
}

  return { normalizeLanguage, highlightCode };
})();

export const normalizeLanguage = syntaxEngine.normalizeLanguage;
export const highlightCode = syntaxEngine.highlightCode;
