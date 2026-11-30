import { useState } from "react";
import { TbCheck as Check, TbCopy as Copy } from "react-icons/tb";

import { cn } from "@/lib/platform/utils";
import { m } from "@/paraglide/messages.js";

const MCP_RUN = "npx -y create-better-fullstack@latest mcp";

const AGENTS = [
  { id: "any", label: m.homeAgentAnyAgent, command: "npx create-better-fullstack@latest install" },
  {
    id: "claude",
    label: () => "Claude Code",
    command: `claude mcp add --scope user better-fullstack -- ${MCP_RUN}`,
  },
  { id: "codex", label: () => "Codex", command: `codex mcp add better-fullstack -- ${MCP_RUN}` },
  {
    id: "gemini",
    label: () => "Gemini",
    command: `gemini mcp add --scope user better-fullstack ${MCP_RUN}`,
  },
] as const;

type AgentId = (typeof AGENTS)[number]["id"];

const GLOBE_GRID = 34;
const GLOBE_DOTS = Array.from({ length: GLOBE_GRID * GLOBE_GRID }, (_, index) => {
  const col = index % GLOBE_GRID;
  const row = Math.floor(index / GLOBE_GRID);
  const x = (col + 0.5) / GLOBE_GRID - 0.5;
  const y = (row + 0.5) / GLOBE_GRID - 0.5;
  const q = (x * x + y * y) * 4;
  if (q > 1) return null;
  const z = Math.sqrt(1 - q);
  const light = Math.max(0, -x * 1.2 - y * 1.1 + z * 0.9);
  const band = 0.5 + 0.5 * Math.sin((x * 3 + y * 2 + z) * 7);
  const radius = Math.min(0.46, 0.08 + 0.38 * light * (0.55 + 0.45 * band));
  return { cx: col + 0.5, cy: row + 0.5, r: Math.round(radius * 1000) / 1000 };
}).filter((dot) => dot !== null);

function HalftoneGlobe() {
  return (
    <svg
      aria-hidden
      viewBox={`-6 -6 ${GLOBE_GRID + 12} ${GLOBE_GRID + 12}`}
      className="size-full text-[#12130e]"
    >
      {[19, 21.5].map((radius) => (
        <circle
          key={radius}
          cx={GLOBE_GRID / 2}
          cy={GLOBE_GRID / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={0.32}
          strokeDasharray="0.1 0.9"
          strokeLinecap="round"
          opacity={0.7}
        />
      ))}
      {GLOBE_DOTS.map((dot) => (
        <circle key={`${dot.cx}-${dot.cy}`} cx={dot.cx} cy={dot.cy} r={dot.r} fill="currentColor" />
      ))}
    </svg>
  );
}

export default function AgentSection() {
  const [agent, setAgent] = useState<AgentId>("any");
  const [copied, setCopied] = useState(false);
  const command = AGENTS.find((entry) => entry.id === agent)?.command ?? "";

  const copy = () => {
    navigator.clipboard.writeText(command).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1600);
        return;
      },
      () => {},
    );
  };

  return (
    <section className="mx-auto max-w-[calc(1576px+1.5rem)] px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="home-grain-fill relative grid items-center gap-10 overflow-hidden rounded-[28px] bg-brand px-6 py-14 text-[#12130e] sm:rounded-[36px] sm:px-12 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em]">
            {m.homeAgentEyebrow()}
          </p>
          <h2 className="mt-5 text-balance text-5xl font-semibold uppercase leading-[0.92] tracking-[-0.045em] sm:text-7xl">
            {m.homeAgentTitle()}
          </h2>
          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-[#12130e]/75 sm:text-lg">
            {m.homeAgentBody()}
          </p>

          <p className="mt-9 font-mono text-[11px] uppercase tracking-[0.22em]">
            {m.homeAgentInstallLabel()}
          </p>
          <div className="mt-3 max-w-xl overflow-hidden rounded-2xl bg-[#f7f9ee] shadow-[0_24px_48px_-30px_rgb(18_19_14/0.6)]">
            <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-[#12130e]/10 p-1.5">
              {AGENTS.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => setAgent(entry.id)}
                  aria-pressed={agent === entry.id}
                  className={cn(
                    "cursor-pointer whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12130e]",
                    agent === entry.id
                      ? "bg-[#12130e] text-[#f7f9ee]"
                      : "text-[#12130e]/60 hover:text-[#12130e]",
                  )}
                >
                  {entry.label()}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 py-3 pr-2 pl-4">
              <span aria-hidden className="font-mono text-xs text-[#12130e]/45">
                $
              </span>
              <code className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs">
                {command}
              </code>
              <button
                type="button"
                onClick={copy}
                aria-label={copied ? m.navCommandCopied() : m.homeCopyCommand()}
                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#12130e] text-[#f7f9ee] transition active:scale-95"
              >
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              </button>
            </div>
          </div>
        </div>

        <div className="mx-auto aspect-square w-full max-w-[460px] opacity-90">
          <HalftoneGlobe />
        </div>
      </div>
    </section>
  );
}
