import { AgentCommandTabs } from "@/components/mcp/agent-command-tabs";
import { m } from "@/paraglide/messages.js";

const HOME_AGENT_IDS = ["claude-code", "codex", "antigravity"];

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
  return (
    <section className="mx-auto max-w-[calc(1576px+1.5rem)] px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="home-grain-fill home-grain-ink relative grid items-center gap-10 overflow-hidden grid-cols-1 rounded-[28px] bg-brand px-6 py-14 text-[#12130e] sm:rounded-[36px] sm:px-12 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em]">
            {m.homeAgentEyebrow()}
          </p>
          <h2 className="mt-5 text-balance text-5xl font-semibold uppercase leading-[0.92] tracking-[-0.045em] sm:text-7xl">
            {m.homeAgentTitle()}
          </h2>
          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-[#12130e]/75 sm:text-lg">
            {m.homeAgentBody()}
          </p>

          <AgentCommandTabs
            mainTabIds={HOME_AGENT_IDS}
            className="mt-9 max-w-xl"
            hintClassName="text-[#12130e]/70"
          />
        </div>

        <div className="mx-auto aspect-square w-full max-w-[280px] opacity-90 sm:max-w-[360px] lg:max-w-[460px]">
          <HalftoneGlobe />
        </div>
      </div>
    </section>
  );
}
