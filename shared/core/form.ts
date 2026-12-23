// What a Form sends: one user message with a `label: value` line per field.
import type { ComponentName } from "./catalog";
import type { Binding, UiNode, Value } from "./types";
import { checklistNeed, checklistOptions } from "../logic/fieldLogic";

/** The inputs a Form collects, in any layout inside it. */
const FIELDS: Partial<Record<ComponentName, true>> = {
  Slider: true,
  Stepper: true,
  Toggle: true,
  Choice: true,
  Radio: true,
  Select: true,
  Checklist: true,
  ListEditor: true,
  Input: true,
  TextArea: true,
  DateInput: true,
  Rating: true,
  OptionCards: true,
  // Only a bound Swatches is a field; a palette has no value to send.
  Swatches: true,
};

const NUMBER = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });

function isNode(value: Value): value is UiNode {
  return typeof value === "object" && value !== null && "kind" in value && value.kind === "node";
}

function isBinding(value: Value | undefined): value is Binding {
  return typeof value === "object" && value !== null && "kind" in value && value.kind === "binding";
}

/** A field value as message text; "" when empty. */
function answer(value: Value): string {
  if (value === null) return "";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return Number.isFinite(value) ? NUMBER.format(value) : "";
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value)) return value.map(answer).filter((item) => item !== "").join(", ");
  return JSON.stringify(value);
}

/** A Checklist pick reads as its option label when it has one; scalar options are their own label. */
function checklistAnswer(node: UiNode, value: Value): Value {
  if (node.type !== "Checklist" || !Array.isArray(value)) return value;
  const labels = new Map<Value, string>();
  for (const option of checklistOptions(node.props.options) ?? []) labels.set(option.value, option.label);
  return value.map((picked) => labels.get(picked) ?? picked);
}

/** A bound field node: the value prop is known to be a binding. */
type FieldNode = UiNode & {
  readonly props: Readonly<Record<string, Value>> & { readonly value: Binding };
};

function isFieldNode(value: Value): value is FieldNode {
  return (
    isNode(value) &&
    value.type !== "Error" &&
    value.type !== "Loading" &&
    Boolean(FIELDS[value.type]) &&
    isBinding(value.props.value)
  );
}

function fieldLabel(node: UiNode): string {
  const label = typeof node.props.label === "string" ? node.props.label.trim() : "";
  if (label !== "") return label;
  const binding = node.props.value;
  return isBinding(binding) ? binding.name : "";
}

function collectFieldNodes(value: Value, out: FieldNode[]): void {
  if (Array.isArray(value)) {
    for (const item of value) collectFieldNodes(item, out);
    return;
  }
  if (!isNode(value)) return;
  if (isFieldNode(value)) {
    out.push(value);
    return;
  }
  for (const prop of Object.values(value.props)) collectFieldNodes(prop, out);
}

/** One `label: value` line per field, in document order, at any depth. */
function collect(value: Value, lines: string[]): void {
  if (Array.isArray(value)) {
    for (const item of value) collect(item, lines);
    return;
  }
  if (!isNode(value)) return;
  if (isFieldNode(value)) {
    const binding = value.props.value;
    const label = typeof value.props.label === "string" ? value.props.label.trim() : "";
    // An unrated Rating holds 0: no answer, not a zero.
    const given = value.type === "Rating" && binding.value === 0 ? null : binding.value;
    const readable = checklistAnswer(value, given);
    const name = label || binding.name;
    // A label that is a question or ends in a colon already reads as a prompt.
    lines.push(`${name}${/[?:]$/.test(name) ? "" : ":"} ${answer(readable) || "—"}`);
    return;
  }
  for (const prop of Object.values(value.props)) collect(prop, lines);
}

/** The message a Form's submit sends: `label: value` per field inside it (label, else state name; lists joined; Yes/No; empty "—"). */
export function formMessage(form: UiNode): string {
  const lines: string[] = [];
  collect(form.props.children ?? null, lines);
  return lines.join("\n");
}

export interface FormBlocker {
  readonly label: string;
  readonly need: number;
  readonly selected: number;
}

export interface FormProgress {
  readonly answered: number;
  readonly total: number;
  /** Checklists that still need more picks before the Form may submit. */
  readonly blockers: readonly FormBlocker[];
}

function fieldAnswered(node: FieldNode): boolean {
  const binding = node.props.value;
  const value = binding.value;
  if (node.type === "Rating") return typeof value === "number" && value > 0;
  if (node.type === "Checklist") return Array.isArray(value) && value.length > 0;
  if (typeof value === "string") return value.trim() !== "";
  if (typeof value === "number") return Number.isFinite(value);
  // A switch's false is itself an answer ("No" in the Form message).
  if (typeof value === "boolean") return true;
  return answer(value) !== "";
}

/**
 * What a Form has collected so far and what still blocks its submit. A
 * Checklist's `required: true` / `min: N` is a hard blocker; every other
 * field only contributes to the answered/total progress.
 */
export function formProgress(form: UiNode): FormProgress {
  const fields: FieldNode[] = [];
  collectFieldNodes(form.props.children ?? null, fields);
  let answered = 0;
  const blockers: FormBlocker[] = [];
  for (const field of fields) {
    const binding = field.props.value;
    if (field.type === "Checklist") {
      const selected = Array.isArray(binding.value) ? binding.value.length : 0;
      const need = checklistNeed(field.props, checklistOptions(field.props.options)?.length ?? 0);
      if (need > 0 && selected < need) {
        blockers.push({ label: fieldLabel(field), need, selected });
      }
      if (need > 0 ? selected >= need : selected > 0) answered += 1;
    } else if (fieldAnswered(field)) {
      answered += 1;
    }
  }
  return { answered, total: fields.length, blockers };
}
