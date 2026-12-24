import { describe, expect, it } from "vitest";
import { compile, evaluate, initialState } from "../core";
import { formMessage, formProgress } from "../core/form";
import { boundedTogglePick } from "./choose-logic";
import { checklistNeed, checklistOptions } from "./fieldLogic";

describe("checklistOptions", () => {
  it("keeps plain string options working", () => {
    expect(checklistOptions(["Email", "Push"])).toEqual([
      {
        value: "Email",
        label: "Email",
        detail: null,
        meta: null,
        icon: null,
        recommended: false,
        disabled: false,
        reason: null,
      },
      {
        value: "Push",
        label: "Push",
        detail: null,
        meta: null,
        icon: null,
        recommended: false,
        disabled: false,
        reason: null,
      },
    ]);
  });

  it("reads a rich option: label, detail, meta, icon, recommended, disabled and reason", () => {
    const [option] = checklistOptions([
      {
        value: "tests",
        label: "补回归测试",
        detail: "覆盖多选与上限",
        meta: "P0",
        icon: "Beaker",
        recommended: true,
        disabled: true,
        reason: "本轮不做",
      },
    ])!;
    expect(option).toMatchObject({
      value: "tests",
      label: "补回归测试",
      detail: "覆盖多选与上限",
      meta: "P0",
      icon: "Beaker",
      recommended: true,
      disabled: true,
      reason: "本轮不做",
    });
  });

  it("accepts hint and title aliases, and lets a label stand in for a missing value", () => {
    const [first, second] = checklistOptions([
      { title: "Docs", hint: "Update the guide" },
      { label: "Radio", detail: "  " },
    ])!;
    expect(first).toMatchObject({ value: "Docs", label: "Docs", detail: "Update the guide" });
    expect(second).toMatchObject({ value: "Radio", label: "Radio", detail: null });
  });

  it("drops null and empty options while a spec is streaming, and rejects non-list options", () => {
    expect(checklistOptions([null, {}, "A", {value: "B"}])!.map((o) => o.value)).toEqual(["A", "B"]);
    expect(checklistOptions("A")).toBeNull();
    expect(checklistOptions(undefined)).toBeNull();
  });
});

describe("boundedTogglePick", () => {
  it("toggles within the ceiling and always allows unticking", () => {
    const all = ["a", "b", "c"];
    expect(boundedTogglePick([], "a", all, 2)).toEqual(["a"]);
    expect(boundedTogglePick(["a"], "b", all, 2)).toEqual(["a", "b"]);
    expect(boundedTogglePick(["a", "b"], "c", all, 2)).toEqual(["a", "b"]);
    expect(boundedTogglePick(["a", "b"], "a", all, 2)).toEqual(["b"]);
    expect(boundedTogglePick(["b"], "c", all, 0)).toEqual(["b", "c"]);
    expect(boundedTogglePick(["b"], "c", all, null)).toEqual(["b", "c"]);
  });

  it("orders newly picked items by their option order, keeping preset extras after them", () => {
    const all = ["a", "b", "c"];
    expect(boundedTogglePick(["c", "external"], "a", all, null)).toEqual(["a", "c", "external"]);
  });
});

describe("rich Checklist specs", () => {
  it("validates the max param and the rich options, and initialises a list state", () => {
    const compiled = compile(`$picked = ["tests"]
Card("总结：接下来先做哪些？", [
  Checklist($picked, [
    {value: "tests", label: "补回归测试", detail: "覆盖多选、上限与禁用状态", meta: "P0", recommended: true},
    {value: "docs", label: "更新指令文档", detail: "写入推荐写法", disabled: true, reason: "本轮不做"}
  ], label: "可多选", max: 2)
])`);
    expect(compiled.diagnostics).toEqual([]);
    expect(compiled.program).not.toBeNull();
    const evaluated = evaluate(compiled.program!, initialState(compiled.program!));
    expect(evaluated.diagnostics).toEqual([]);
    const card = evaluated.roots[0]!;
    const checklist = (card.props.children as { type: string; props: Record<string, unknown> }[])[0]!;
    expect(checklist.type).toBe("Checklist");
    expect(checklist.props.max).toBe(2);
    expect(checklist.props.options).toHaveLength(2);
  });

  it("sends every checked value of a summary multi-select in the Form message", () => {
    const compiled = compile(`$picked = ["tests", "docs"]
Form([
  Checklist($picked, [
    {value: "tests", label: "补回归测试", detail: "覆盖多选"},
    {value: "docs", label: "更新文档"},
    {value: "record", label: "录演示"}
  ], label: "接下来做哪些？", max: 3)
], submit: "按所选开始")`);
    expect(compiled.diagnostics).toEqual([]);
    const evaluated = evaluate(compiled.program!, initialState(compiled.program!));
    expect(evaluated.diagnostics).toEqual([]);
    expect(formMessage(evaluated.roots[0]!)).toBe("接下来做哪些？: 补回归测试, 更新文档");
  });

  it("warns (but coerces) when a Checklist binds a scalar state", () => {
    const compiled = compile('$picked = "a"\nChecklist($picked, ["a", "b"])');
    expect(compiled.diagnostics.some((d) => d.message.includes("needs a list state"))).toBe(true);
  });
});

describe("Checklist requirements and Form progress", () => {
  it("turns required / min into a bounded number of needed picks", () => {
    expect(checklistNeed({}, 4)).toBe(0);
    expect(checklistNeed({ required: true }, 4)).toBe(1);
    expect(checklistNeed({ min: 2 }, 4)).toBe(2);
    expect(checklistNeed({ min: 1.2 }, 4)).toBe(2);
    expect(checklistNeed({ required: true, min: 3 }, 4)).toBe(3);
    expect(checklistNeed({ min: 9 }, 3)).toBe(3);
    expect(checklistNeed({ min: -2 }, 3)).toBe(0);
  });

  it("compiles min / required and reports blockers until enough picks are made", () => {
    const compiled = compile(`$chosen = []
$extra = []
$note = ""
Form([
  Checklist($chosen, ["a", "b", "c"], label: "Pick at least 2", min: 2),
  Checklist($extra, ["x", "y"], label: "Required one", required: true),
  Input($note, label: "Note")
], submit: "Send")`);
    expect(compiled.diagnostics).toEqual([]);
    const program = compiled.program!;
    const empty = formProgress(evaluate(program, initialState(program)).roots[0]!);
    expect(empty).toMatchObject({ total: 3, answered: 0 });
    expect(empty.blockers).toEqual([
      { label: "Pick at least 2", need: 2, selected: 0 },
      { label: "Required one", need: 1, selected: 0 },
    ]);

    const partial = formProgress(
      evaluate(program, { ...initialState(program), chosen: ["a"], extra: ["x"], note: "hi" }).roots[0]!,
    );
    expect(partial.answered).toBe(2);
    expect(partial.blockers).toEqual([{ label: "Pick at least 2", need: 2, selected: 1 }]);

    const done = formProgress(
      evaluate(program, { ...initialState(program), chosen: ["a", "b"], extra: ["x"], note: "hi" }).roots[0]!,
    );
    expect(done).toEqual({ answered: 3, total: 3, blockers: [] });
  });
});
