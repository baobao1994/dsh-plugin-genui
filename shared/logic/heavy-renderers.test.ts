import { describe, expect, it } from "vitest";
import { sanitizeEChartOption } from "./echart";
import { normalizeMermaidSource } from "./mermaid-source";
import { readScene3D } from "./scene3d";

describe("sanitizeEChartOption", () => {
  it("keeps arrays of scalars and forces tooltip to richText", () => {
    const result = sanitizeEChartOption({
      tooltip: { trigger: "axis" },
      xAxis: { type: "category", data: ["Q1", "Q2"] },
      series: [{ type: "bar", data: [1, 2] }],
    });
    expect(result.problem).toBeNull();
    expect(result.option?.tooltip).toEqual({ trigger: "axis", renderMode: "richText" });
    expect(result.option?.series).toEqual([{ type: "bar", data: [1, 2] }]);
    expect(result.truncated).toBe(false);
  });

  it("harden tooltip arrays as well", () => {
    const result = sanitizeEChartOption({ tooltip: [{ trigger: "item" }, { trigger: "axis" }] });
    expect(result.option?.tooltip).toEqual([
      { trigger: "item", renderMode: "richText" },
      { trigger: "axis", renderMode: "richText" },
    ]);
  });

  it("drops functions, HTML-ish strings, CSS url() and non-finite numbers", () => {
    const result = sanitizeEChartOption({
      title: { text: "<img src=x onerror=alert(1)>" },
      backgroundColor: "url(https://evil.example/x)",
      series: [{ type: "line", data: [1, Infinity, 2] }],
      onclick: () => 1,
      keep: { ok: true, n: null },
    });
    expect(result.option).not.toHaveProperty("onclick");
    expect(result.option).not.toHaveProperty("backgroundColor");
    expect((result.option?.title as Record<string, unknown>).text).toBeUndefined();
    expect(result.option?.series).toEqual([{ type: "line", data: [1, 2] }]);
    expect(result.option?.keep).toEqual({ ok: true, n: null });
  });

  it("caps huge arrays and reports truncation", () => {
    const result = sanitizeEChartOption({ series: [{ data: Array(1500).fill(1) }] });
    expect(result.truncated).toBe(true);
    expect((result.option?.series as Array<{ data: number[] }>)[0].data).toHaveLength(1000);
  });

  it("rejects a non-object root with a readable problem", () => {
    expect(sanitizeEChartOption("not an option")).toEqual({
      option: null,
      problem: "EChart needs an option object",
      truncated: false,
    });
  });
});

describe("normalizeMermaidSource", () => {
  it("leaves declared diagram types alone", () => {
    expect(normalizeMermaidSource("flowchart LR\nA --> B")).toEqual({
      source: "flowchart LR\nA --> B",
      prefixed: false,
    });
    expect(normalizeMermaidSource("sequenceDiagram\nA->>B: hello").prefixed).toBe(false);
  });

  it("adds a flowchart header when the body is clearly a flowchart", () => {
    expect(normalizeMermaidSource("A[Start] --> B[End]")).toEqual({
      source: "flowchart TD\nA[Start] --> B[End]",
      prefixed: true,
    });
    expect(normalizeMermaidSource("A --> B").prefixed).toBe(true);
  });

  it("looks past comments and directives for a declaration", () => {
    const source = "%%{init: {'theme': 'base'}}%%\n%% a comment\nflowchart TD\nA --> B";
    expect(normalizeMermaidSource(source).prefixed).toBe(false);
    expect(normalizeMermaidSource("%% comment\nA --> B").prefixed).toBe(true);
  });

  it("does not guess a diagram type for plain text or an empty value", () => {
    expect(normalizeMermaidSource("just some words")).toEqual({
      source: "just some words",
      prefixed: false,
    });
    expect(normalizeMermaidSource("")).toEqual({ source: "", prefixed: false });
    expect(normalizeMermaidSource(null)).toEqual({ source: "", prefixed: false });
  });
});

describe("readScene3D", () => {
  it("reads meshes with defaults and normalizes common values", () => {
    const { scene, problem } = readScene3D({
      meshes: [
        { shape: "Box", color: "#4f8ef7", position: [1, 2, 3], rotation: [0.5, 0, 0], size: 2, scale: 1.5 },
        { shape: "sphere" },
      ],
      ambient: 1.2,
      background: "#101418",
    });
    expect(problem).toBeNull();
    expect(scene?.ambient).toBe(1.2);
    expect(scene?.background).toBe("#101418");
    expect(scene?.meshes[0]).toMatchObject({
      shape: "box",
      color: "#4f8ef7",
      position: [1, 2, 3],
      rotation: [0.5, 0, 0],
      size: 2,
      scale: 1.5,
      opacity: 1,
    });
    expect(scene?.meshes[1]).toMatchObject({
      shape: "sphere",
      color: null,
      position: [0, 0, 0],
      rotation: [0, 0, 0],
      scale: 1,
      size: null,
    });
  });

  it("skips invalid shapes and objects, and reports a readable problem when none remain", () => {
    const partial = readScene3D({ meshes: [{ shape: "sphere" }, { shape: "donut" }, 7, null] });
    expect(partial.scene?.meshes).toHaveLength(1);
    expect(partial.skipped).toBe(3);
    const empty = readScene3D({ meshes: [{ shape: "donut" }] });
    expect(empty.scene).toBeNull();
    expect(empty.problem).toContain("no valid meshes");
    expect(readScene3D({ meshes: "nope" }).problem).toBe("Scene3D needs a meshes list");
  });

  it("caps mesh count, clamps numeric ranges and rejects unsafe colors", () => {
    const meshes = Array.from({ length: 40 }, () => ({ shape: "box", scale: 999, opacity: 8, metalness: -2 }));
    const { scene } = readScene3D({ meshes, ambient: 99, background: "url(https://evil.example/x)" });
    expect(scene?.meshes).toHaveLength(32);
    expect(scene?.meshes[0].scale).toBe(20);
    expect(scene?.meshes[0].opacity).toBe(1);
    expect(scene?.meshes[0].metalness).toBe(0);
    expect(scene?.ambient).toBe(2.5);
    expect(scene?.background).toBeNull();
  });

  it("widens a two-value [radius, tube] size for torus / cone / cylinder", () => {
    const { scene } = readScene3D({ meshes: [{ shape: "torus", size: [0.9, 0.25] }] });
    expect(scene?.meshes[0].size).toEqual([0.9, 0.25, 0.25]);
    expect(readScene3D({ meshes: [{ shape: "box", size: [1, 2] }] }).scene?.meshes[0].size).toEqual([1, 2, 2]);
    expect(readScene3D({ meshes: [{ shape: "box", size: [Number.NaN] }] }).scene?.meshes[0].size).toBeNull();
  });
});
