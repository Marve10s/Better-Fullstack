import { expect, test } from "bun:test";

import { TuiController } from "@/tui/controller";
import { Scene } from "@/tui/scene";
import { summarize } from "@/tui/summary";

function render(controller: TuiController, scene = new Scene(false, 0), now = 2000) {
  scene.render({
    controller,
    summary: summarize(controller),
    width: 60,
    height: 16,
    iconMode: "plain",
    now,
  });
  return String.fromCodePoint(...scene.canvas.chars);
}

test("numeric shortcuts select only visible rows, including on later pages", async () => {
  const controller = new TuiController();
  const scene = new Scene(true, 0);
  const selected = controller.select(
    {
      message: "Select framework",
      options: Array.from({ length: 50 }, (_, index) => ({
        label: `Choice ${index}`,
        value: index,
      })),
    },
    { canGoBack: false },
  );
  const initial = render(controller, scene);
  expect(initial).toContain("Choice 0");
  expect(initial).toContain("Choice 1");
  for (let i = 0; i < 45; i++) controller.handleKey({ name: "down" });
  const screen = render(controller, scene, 4000);
  const first = controller.window.start;
  expect(first).toBeGreaterThan(0);
  expect(screen).toContain(`Choice ${first}`);
  controller.handleKey({ name: "1", sequence: "1" });
  expect(await selected).toBe(first);
});

test("a styled question and the current answer are readable before the animation ends", async () => {
  const controller = new TuiController();
  const scene = new Scene(true, 0);
  const selected = controller.select(
    {
      message: "Choose sections \x1b[2m(essentials included)\x1b[22m",
      options: [
        { label: "Database", value: "db" },
        { label: "Deployment", value: "deploy" },
      ],
    },
    { canGoBack: false },
  );
  expect(render(controller, scene)).toContain("Choose sections (essentials included)");
  controller.handleKey({ name: "down" });
  expect(render(controller, scene, 2001)).toContain("Deployment");
  controller.handleKey({ name: "up" });
  expect(render(controller, scene, 2002)).toContain("Deployment");
  controller.handleKey({ name: "3", sequence: "3" });
  expect(controller.prompt).toBeDefined();
  controller.handleKey({ name: "2", sequence: "2" });
  expect(await selected).toBe("deploy");
});

test("a full progress log keeps the active step above the bar", () => {
  const controller = new TuiController();
  controller.launch("Starting");
  for (let i = 0; i < 18; i++) controller.addNotice(`✓ Step ${i}`);
  controller.addNotice("◐ Running cargo build...");
  const screen = render(controller);
  expect(screen).toContain("Running cargo build");
  expect(screen).toContain("░");
});

test("installer stderr cannot finish the active step or hide the progress bar", () => {
  const controller = new TuiController();
  controller.launch("Starting");
  controller.addNotice("Running bun install");
  controller.addNotice("Resolving packages\n✓ Downloaded dependencies\n", "stderr");
  const screen = render(controller);
  expect(screen).toContain("Downloaded dependencies");
  expect(screen).toContain("Running bun install");
  expect(screen).toContain("░");
  controller.addNotice("Dependencies installed successfully");
  const finished = render(controller);
  expect(finished).toContain("Dependencies installed successfully");
  expect(finished).not.toContain("░");
});

test("a compact landing card directs the user to omitted instructions", async () => {
  const controller = new TuiController();
  const done = controller.land({
    projectName: "example",
    stack: ["rust"],
    nextSteps: ["cd example", "prepare .env", "cargo build", "cargo run"],
    command: "bun create better-fullstack",
    tree: [],
    elapsedMs: 100,
    failures: [],
  });
  expect(render(controller)).toContain("more steps in the full log");
  controller.handleKey({ name: "return" });
  await done;
});

test("review shows all warnings before accepting launch", async () => {
  const controller = new TuiController();
  const warnings = Array.from({ length: 16 }, (_, index) => `Skipped feature ${index}`);
  const reviewed = controller.review({ lines: ["Project: demo"], command: "demo", warnings });
  const scene = new Scene(true, 0);
  expect(render(controller, scene)).toContain("Skipped feature 0");
  controller.handleKey({ name: "return" });
  expect(controller.phase.kind).toBe("review");
  for (let i = 0; i < 16; i++) controller.handleKey({ name: "down" });
  expect(render(controller, scene)).toContain("Skipped feature 15");
  controller.handleKey({ name: "return" });
  await reviewed;
});

test("review scrolls to the suffix of a long stack part", async () => {
  const controller = new TuiController();
  const reviewed = controller.review({
    lines: [`Stack Part: backend:go:gin@${"nested/".repeat(16)}payments`],
    command: "demo",
    warnings: [],
  });
  render(controller);
  for (let i = 0; i < 12; i++) controller.handleKey({ name: "down" });
  expect(render(controller)).toContain("payments");
  controller.handleKey({ name: "return" });
  await reviewed;
});

test("a long stack and setup failures leave room for the landing controls", async () => {
  const controller = new TuiController();
  const done = controller.land({
    projectName: "app",
    stack: [
      "typescript",
      "tanstack-router",
      "native-uniwind",
      "postgres",
      "better-auth",
      "hono",
      "drizzle",
      "vitest",
      "react-hook-form",
      "tailwind",
      "shadcn-ui",
    ],
    tree: [],
    nextSteps: ["cd app", "bun install", "bun run db:push", "bun run dev"],
    failures: ["Install dependencies", "Generate database client", "Prepare native workspace"],
    command: "bun create better-fullstack",
    elapsedMs: 100,
  });
  const screen = render(controller);
  expect(screen).toContain("3 setup");
  expect(screen).toContain("exit and print");
  expect(screen).toContain("copy command");
  controller.handleKey({ name: "return" });
  await done;
});

test("long paths keep the project name and caret visible", async () => {
  const controller = new TuiController();
  const value = "long-directory/".repeat(5) + "my-app";
  const result = controller.text(
    { message: "Project path", initialValue: value },
    { canGoBack: false },
  );
  expect(render(controller)).toContain("/my-app▌");
  controller.handleKey({ name: "return" });
  expect(await result).toBe(value);
});

test("the live command includes the version channel supplied on the command line", () => {
  expect(summarize(new TuiController("app", "beta")).command).toContain("--version-channel beta");
});

test("the Convex frontend address survives landing card truncation at 24 rows", async () => {
  const controller = new TuiController();
  const done = controller.land({
    projectName: "app",
    stack: ["typescript", "next", "convex"],
    tree: ["apps", "packages"],
    nextSteps: [
      "cd app",
      "bun install",
      "bun run dev:setup",
      "(this will guide you through Convex project setup)",
      "Copy environment variables from",
      "packages/backend/.env.local to apps/*/.env",
      "bun run dev",
      "Your project will be available at:",
      "• Frontend: http://localhost:3000",
    ],
    failures: [],
    command: "bun create better-fullstack",
    elapsedMs: 100,
  });
  const scene = new Scene(false, 0);
  scene.render({
    controller,
    summary: summarize(controller),
    width: 80,
    height: 24,
    iconMode: "plain",
    now: 2000,
  });
  const screen = String.fromCodePoint(...scene.canvas.chars);
  expect(screen).toContain("http://localhost:3000");
  expect(screen).toContain("exit and print");
  controller.handleKey({ name: "return" });
  await done;
});
