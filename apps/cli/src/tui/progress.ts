export type ProgressState = "active" | "done" | "warn" | "error";

export type ProgressLine = { text: string; state: ProgressState };

const SPINNER_FRAMES = new Set(["◒", "◐", "◓", "◑"]);
const DONE_MARKS = new Set(["◇", "◆", "●", "✔", "✓", "√"]);
const WARN_MARKS = new Set(["▲", "⚠"]);
const ERROR_MARKS = new Set(["■", "✗", "✖"]);
const INSTALL_START = /^(?:Running |Creating a virtual environment )/;
const FRAME_CHARS = /^[│┌└├─╭╮╰╯┃|\s]+/;

function settleActive(lines: ProgressLine[], state: ProgressState, text: string): ProgressLine[] {
  const last = lines.at(-1);
  if (last?.state === "active") return [...lines.slice(0, -1), { text, state }];
  return [...lines, { text, state }];
}

function pushUnique(lines: ProgressLine[], line: ProgressLine): ProgressLine[] {
  const last = lines.at(-1);
  if (last && last.text === line.text && last.state === line.state) return lines;
  return [...lines, line];
}

export function appendProgress(
  lines: ProgressLine[],
  output: string,
  source: "stdout" | "stderr" = "stdout",
): ProgressLine[] {
  const tail = lines.at(-1);
  const active = source === "stderr" && tail?.state === "active" ? tail : undefined;
  let next = active ? lines.slice(0, -1) : lines;
  for (const raw of output.split(/\r\n|\r|\n/)) {
    const line = raw.replace(FRAME_CHARS, "").trim();
    if (!line || line.startsWith("still working: ")) continue;
    const last = next.at(-1);
    const mark = [...line][0] ?? "";
    const body = line.slice(mark.length).trim();
    if (source === "stdout" && INSTALL_START.test(line)) {
      next = settleActive(next, "active", line);
    } else if (source === "stdout" && SPINNER_FRAMES.has(mark)) {
      const text = body.replace(/\.+$/, "");
      if (text) next = settleActive(next, "active", text);
    } else if (DONE_MARKS.has(mark) && body) {
      next = settleActive(next, "done", body);
    } else if (WARN_MARKS.has(mark) && body) {
      next = settleActive(next, "warn", body);
    } else if (ERROR_MARKS.has(mark) && body) {
      next = settleActive(next, "error", body);
    } else if (last?.state === "active" && INSTALL_START.test(last.text)) {
      next = settleActive(next, "done", line);
    } else {
      next = pushUnique(next, { text: line, state: "done" });
    }
  }
  return active ? [...next.slice(-39), active] : next.slice(-40);
}

const MAX_NEXT_STEPS = 10;

export function extractNextSteps(output: string): string[] {
  const lines = output.split(/\r\n|\r|\n/).map((line) =>
    line
      .replace(FRAME_CHARS, "")
      .replace(/[│╮╯]+\s*$/, "")
      .trim(),
  );
  const start = lines.findIndex((line) => /^next steps:?$/i.test(line));
  if (start === -1) return [];
  const steps: string[] = [];
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line) {
      const addresses =
        lines[i + 1] === "Your project will be available at:" && lines[i + 2]?.includes("http");
      if (steps.length > 0 && !addresses) break;
      continue;
    }
    steps.push(line.replace(/^\d+\.\s*/, ""));
    if (steps.length === MAX_NEXT_STEPS) break;
  }
  return steps;
}
