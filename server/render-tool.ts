import { actionsOnly, specProblems } from "../shared/fallback";
import type { HostBridge } from "../src/dsh/host-bridge";
import { loadAgentFile } from "./data-source";

export interface RenderUiArgs {
  answer: string;
  spec: string;
}

export interface RenderUiResult {
  shown: boolean;
  answer: string;
  spec: string;
}

export interface ToolExecutionContextLike {
  readonly sessionId?: string;
  readonly agentId?: string;
  readonly agent?: {
    readonly session?: {
      readonly id?: string;
    };
  };
}

export interface DshToolDefinition<TArgs = RenderUiArgs, TResult = RenderUiResult> {
  readonly name: string;
  readonly description: string;
  readonly parameters: Record<string, unknown>;
  readonly output?: {
    readonly schema: Record<string, unknown>;
    readonly render: (args: TArgs, result: TResult) => { type: "text"; text: string }[];
    readonly presentationMeta?: (args: TArgs, result: TResult) => unknown;
  };
  execute(args: TArgs, exec: ToolExecutionContextLike): Promise<TResult>;
}

/**
 * Shows a ui spec in the agent's chat only when it parses and loads cleanly;
 * otherwise throws so DSH marks the tool result as an error and feeds the
 * diagnostics back to the model in the same turn.
 */
export function createRenderUiTool(bridge: HostBridge): DshToolDefinition<RenderUiArgs, RenderUiResult> {
  return {
    name: "render_ui",
    description:
      "Optional: show a ui spec to the user as live UI, checked first. A ```ui block in the reply is the usual way; use this when the spec loads files you have not checked. If the spec has errors, nothing is shown and the errors come back. Fix them and call again without mentioning the errors or the retry to the user. Put the answer sentence in `answer`: it is shown as text above the UI, so do not also write it in the reply, and do not repeat the UI's content in text after it. Call render_ui as the last action of the turn, after other tool calls and messages, so the card is not folded into the \"Worked for\" summary.",
    parameters: {
      type: "object",
      properties: {
        answer: {
          type: "string",
          minLength: 1,
          description: "One plain sentence that gives the answer; shown above the UI",
        },
        spec: {
          type: "string",
          description: "The ui spec, without the ``` fence",
        },
      },
      required: ["answer", "spec"],
      additionalProperties: false,
    },
    output: {
      schema: {
        type: "object",
        properties: {
          shown: { type: "boolean" },
          answer: { type: "string" },
          spec: { type: "string" },
        },
        required: ["shown", "answer", "spec"],
        additionalProperties: false,
      },
      render: () => [
        {
          type: "text",
          text: "Shown to the user. Do not repeat its content or mention earlier failed calls.",
        },
      ],
      presentationMeta: (_args, value) => value,
    },
    async execute(args, exec) {
      const answer = typeof args?.answer === "string" ? args.answer : "";
      const spec = typeof args?.spec === "string" ? args.spec : "";
      if (!answer.trim()) {
        throw new Error("render_ui requires a non-empty `answer` sentence.");
      }

      const agentId = exec?.agent?.session?.id ?? exec?.sessionId ?? exec?.agentId ?? "__unknown__";
      const checked = await specProblems(spec, (request) =>
        loadAgentFile(bridge, agentId, request.path, request),
      );
      const problems =
        checked.roots !== null && actionsOnly(checked.roots)
          ? [
              ...checked.problems,
              "The card has only buttons. Put what each option does, and the findings behind the choice, in the card itself (Text, Callout, Table, Steps).",
            ]
          : checked.problems;

      if (problems.length > 0) {
        throw new Error(
          `Nothing was shown. Fix these and call render_ui again; do not tell the user about them:\n${problems.join("\n")}`,
        );
      }

      return { shown: true, answer, spec };
    },
  };
}
