import { describe, expect, mock, test } from "bun:test";

import type { TuiController, TuiPrompt } from "@/tui/controller";

import { getPromptDriver, runWithContextAsync, setPromptDriver } from "@/presentation/context";
import * as navigable from "@/prompts/core/navigable";

type Script = Record<string, unknown>;

const real = { ...navigable };
let script: Script = {};

function scripted<T>(message: string, fallback: T): Promise<T> {
  return Promise.resolve((message in script ? script[message] : fallback) as T);
}

mock.module("@/prompts/core/navigable", () => ({
  ...real,
  navigableSelect: <T>(opts: navigable.NavigableSelectOptions<T>) =>
    getPromptDriver()
      ? real.navigableSelect(opts)
      : scripted(
          opts.message,
          opts.initialValue ?? opts.options.find((option) => !option.disabled)?.value,
        ),
  navigableMultiselect: <T>(opts: navigable.NavigableMultiselectOptions<T>) =>
    getPromptDriver()
      ? real.navigableMultiselect(opts)
      : scripted(opts.message, opts.initialValues ?? []),
  navigableConfirm: (opts: navigable.NavigableConfirmOptions) =>
    getPromptDriver()
      ? real.navigableConfirm(opts)
      : scripted(opts.message, opts.initialValue ?? true),
  navigableText: (opts: navigable.NavigableTextOptions) =>
    getPromptDriver()
      ? real.navigableText(opts)
      : scripted(opts.message, opts.initialValue ?? opts.defaultValue ?? ""),
}));

function moveTo(
  controller: TuiController,
  prompt: Exclude<TuiPrompt, { kind: "text" }>,
  value: unknown,
) {
  const index = prompt.options.findIndex((option) => option.value === value);
  if (index === -1) throw new Error(`"${prompt.message}" offers no ${String(value)}`);
  for (let step = 0; prompt.cursor !== index && step <= prompt.options.length; step++) {
    controller.handleKey({ name: "down" });
  }
}

function answer(controller: TuiController, prompt: TuiPrompt, quickPick: boolean) {
  if (!(prompt.message in script)) return controller.handleKey({ name: "return" });
  const target = script[prompt.message];
  const index =
    prompt.kind === "select" ? prompt.options.findIndex((option) => option.value === target) : -1;
  if (quickPick && index >= 0 && index < 9) {
    const digit = String(index + 1);
    return controller.handleKey({ name: digit, sequence: digit });
  }
  if (prompt.kind === "text") {
    for (const _ of prompt.input) controller.handleKey({ name: "backspace" });
    for (const char of String(target)) controller.handleKey({ name: char, sequence: char });
  } else if (prompt.kind === "multiselect") {
    const wanted = target as unknown[];
    for (const value of prompt.selected.filter((value) => !wanted.includes(value))) {
      moveTo(controller, prompt, value);
      controller.handleKey({ name: "space" });
    }
    for (const value of wanted.filter((value) => !prompt.selected.includes(value))) {
      moveTo(controller, prompt, value);
      controller.handleKey({ name: "space" });
    }
  } else {
    moveTo(controller, prompt, target);
  }
  controller.handleKey({ name: "return" });
}

async function gather(stack: Script) {
  script = stack;
  const { gatherConfig } = await import("@/prompts/core/config-prompts");
  return gatherConfig({}, "equivalence-app", "/virtual/equivalence-app", "equivalence-app");
}

async function gatherClassic(stack: Script) {
  return runWithContextAsync({}, () => gather(stack));
}

async function gatherWithTui(stack: Script, quickPick = false) {
  const { TuiController } = await import("@/tui/controller");
  const controller = new TuiController();
  const answered = new WeakSet<TuiPrompt>();
  controller.subscribe(() => {
    const prompt = controller.prompt;
    if (!prompt || answered.has(prompt)) return;
    answered.add(prompt);
    queueMicrotask(() => answer(controller, prompt, quickPick));
  });
  const config = await runWithContextAsync({}, () => {
    setPromptDriver(controller);
    return gather(stack);
  });
  return { config, prompts: controller.decisions.length, controller };
}

const STACKS: Record<string, Script> = {
  "TypeScript, full scope": {
    "Select ecosystem": "typescript",
    "How much do you want to configure?": "full",
    "Select web framework": "next",
    "Select backend": "hono",
    "Select runtime": "node",
    "Select database": "postgres",
    "Select ORM": "prisma",
    "Generate AI documentation files?": ["agents-md"],
    "Initialize git repository?": false,
    "Install dependencies?": false,
  },
  "Rust, core scope": {
    "Select ecosystem": "rust",
    "How much do you want to configure?": "core",
    "Select Rust web framework": "actix-web",
    "Run cargo build?": false,
  },
  "Python, full scope": {
    "Select ecosystem": "python",
    "How much do you want to configure?": "full",
    "Select Python web framework": "django",
    "Select Python AI/ML frameworks": ["langchain", "openai-sdk"],
    "Run uv sync --extra dev?": false,
  },
};

describe("beta TUI config equivalence", () => {
  for (const [name, stack] of Object.entries(STACKS)) {
    test(`${name}: TUI selections produce the classic config`, async () => {
      const classic = await gatherClassic(stack);
      const { config, prompts } = await gatherWithTui(stack);

      expect(prompts).toBeGreaterThan(Object.keys(stack).length);
      expect(config).toEqual(classic);
    });
  }

  test("backspace at the standalone frontend picker keeps the wizard open", async () => {
    const { selectFrontendEcosystem } =
      await import("@/prompts/ecosystems/multi-ecosystem-composer");
    const { TuiController } = await import("@/tui/controller");
    await runWithContextAsync({ silent: true }, async () => {
      const controller = new TuiController();
      setPromptDriver(controller);
      const selected = selectFrontendEcosystem();
      controller.handleKey({ name: "backspace" });
      controller.handleKey({ name: "return" });
      expect(await selected).toBe("typescript");
    });
  });

  test("multi-ecosystem choices appear without a single-stack command", async () => {
    const { summarize } = await import("@/tui/summary");
    const stack = {
      "Select project composition": "multi",
      "How much do you want to configure?": "core",
      "Select TypeScript web frontend": "next",
      "Select backend ecosystem": "go",
    };
    const { controller, config } = await gatherWithTui(stack);
    expect(config).toEqual(await gatherClassic(stack));
    const summary = summarize(controller);
    const labels = summary.nodes.map((node) => node.label);
    expect(labels).toEqual(expect.arrayContaining(["next", "go"]));
    expect(labels).not.toContain("core");
    expect(summary.command).toBe("");
    const { displayConfig } = await import("@/config/display-config");
    const lines = displayConfig(config, { expandStackParts: true }).split("\n");
    const frontend = lines.findIndex((line) => line.includes("frontend:typescript:next"));
    const backend = lines.findIndex((line) => line.includes("backend:go:"));
    expect(frontend).toBeGreaterThanOrEqual(0);
    expect(backend).toBeGreaterThan(frontend);
  });

  test("the live summary keeps both accepted frontends", async () => {
    const { summarize } = await import("@/tui/summary");
    const { controller, config } = await gatherWithTui({
      ...STACKS["TypeScript, full scope"],
      "Select project type": ["web", "native"],
      "Choose native": "native-bare",
    });
    expect(config.frontend).toEqual(["next", "native-bare"]);
    expect(summarize(controller).nodes.map((node) => node.label)).toEqual(
      expect.arrayContaining(["next", "native-bare"]),
    );
  });

  test("the live command reflects the standalone version choice", async () => {
    const { TuiController } = await import("@/tui/controller");
    const { summarize } = await import("@/tui/summary");
    const { getVersionChannelChoice } = await import("@/prompts/project/version-channel");
    await runWithContextAsync({}, async () => {
      const controller = new TuiController();
      setPromptDriver(controller);
      const channel = getVersionChannelChoice();
      controller.handleKey({ name: "3", sequence: "3" });
      expect(await channel).toBe("beta");
      expect(summarize(controller).command).toContain("--version-channel beta");
    });
  });

  test("quick-pick number keys produce the same config as arrow keys", async () => {
    const stack = STACKS["TypeScript, full scope"] ?? {};
    const arrows = await gatherWithTui(stack);
    const digits = await gatherWithTui(stack, true);
    expect(digits.config).toEqual(arrows.config);
  });
});

test("Back from native restarts frontend choices without counting abandoned answers", async () => {
  const { getFrontendChoice } = await import("@/prompts/architecture/frontend");
  const { setPromptStep } = await import("@/presentation/context");
  const { TuiController } = await import("@/tui/controller");
  await runWithContextAsync({}, async () => {
    const controller = new TuiController();
    setPromptDriver(controller);
    setPromptStep({ key: "frontend", results: {} });
    const selection = getFrontendChoice();
    controller.handleKey({ name: "2", sequence: "2" });
    controller.handleKey({ name: "return" });
    await Bun.sleep(0);
    expect(controller.prompt?.message).toBe("Select web framework");
    controller.handleKey({ name: "return" });
    await Bun.sleep(0);
    expect(controller.prompt?.message).toBe("Choose native");
    controller.handleKey({ name: "backspace" });
    await Bun.sleep(0);
    expect(controller.prompt?.message).toBe("Select project type");
    expect(controller.decisions).toHaveLength(0);
    controller.handleKey({ name: "return" });
    await Bun.sleep(0);
    controller.handleKey({ name: "return" });
    await selection;
    expect(controller.decisions).toHaveLength(2);
  });
});
