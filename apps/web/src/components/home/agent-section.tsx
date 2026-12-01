import { useCallback, useState } from "react";
import { TbCheck as Check, TbChevronDown as ChevronDown, TbCopy as Copy } from "react-icons/tb";

import type { AgentTab } from "@/components/mcp/agent-command-tabs";

import { AGENT_TABS, AgentTabIcon } from "@/components/mcp/agent-command-tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/platform/utils";
import { m } from "@/paraglide/messages.js";

const MAIN_AGENT_IDS = new Set(["claude-code", "codex", "antigravity"]);
const MAIN_AGENTS = AGENT_TABS.filter((tab) => MAIN_AGENT_IDS.has(tab.id));
const MORE_AGENTS = AGENT_TABS.filter((tab) => !MAIN_AGENT_IDS.has(tab.id));

const INK = "12130e";
const PAPER = "f7f9ee";

const TAB =
  "flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12130e]";
const TAB_ACTIVE = "bg-[#12130e] text-[#f7f9ee]";
const TAB_IDLE = "text-[#12130e]/60 hover:text-[#12130e]";

function AgentButton({
  tab,
  active,
  onSelect,
}: {
  tab: AgentTab;
  active: boolean;
  onSelect: (id: string) => void;
}) {
  const select = useCallback(() => onSelect(tab.id), [onSelect, tab.id]);

  return (
    <button
      type="button"
      onClick={select}
      aria-pressed={active}
      className={cn(TAB, active ? TAB_ACTIVE : TAB_IDLE)}
    >
      <AgentTabIcon tab={tab} active={active} monoColor={active ? PAPER : INK} />
      {tab.label}
    </button>
  );
}

function MoreAgentItem({ tab, onSelect }: { tab: AgentTab; onSelect: (id: string) => void }) {
  const select = useCallback(() => onSelect(tab.id), [onSelect, tab.id]);

  return (
    <DropdownMenuItem onClick={select}>
      <AgentTabIcon tab={tab} active={false} />
      {tab.label}
    </DropdownMenuItem>
  );
}

function MoreAgentsMenu({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const selected = MORE_AGENTS.find((tab) => tab.id === activeId);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={cn(TAB, selected ? TAB_ACTIVE : TAB_IDLE)}>
        {selected ? <AgentTabIcon tab={selected} active monoColor={PAPER} /> : null}
        {selected ? selected.label : m.homeAgentMore()}
        <ChevronDown aria-hidden className="size-3.5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-auto min-w-52">
        {MORE_AGENTS.map((tab) => (
          <MoreAgentItem key={tab.id} tab={tab} onSelect={onSelect} />
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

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
  const [agentId, setAgentId] = useState(MAIN_AGENTS[0].id);
  const [copied, setCopied] = useState(false);
  const agent = AGENT_TABS.find((tab) => tab.id === agentId) ?? MAIN_AGENTS[0];

  const select = useCallback((id: string) => {
    setAgentId(id);
    setCopied(false);
  }, []);

  const copy = () => {
    navigator.clipboard.writeText(agent.command).then(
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

          <p
            className={cn(
              "mt-9 font-mono text-[11px]",
              agent.target ? "tracking-[0.04em]" : "uppercase tracking-[0.22em]",
            )}
          >
            {agent.target ? m.llmPasteInto({ target: agent.target }) : m.homeAgentInstallLabel()}
          </p>
          <div className="mt-3 max-w-xl overflow-hidden rounded-2xl bg-[#f7f9ee] shadow-[0_24px_48px_-30px_rgb(18_19_14/0.6)]">
            <div className="flex flex-wrap gap-1 border-b border-[#12130e]/10 p-1.5">
              {MAIN_AGENTS.map((tab) => (
                <AgentButton key={tab.id} tab={tab} active={agentId === tab.id} onSelect={select} />
              ))}
              <MoreAgentsMenu activeId={agentId} onSelect={select} />
            </div>
            <div className="flex items-center gap-3 py-3 pr-2 pl-4">
              {agent.shell ? (
                <span aria-hidden className="font-mono text-xs text-[#12130e]/45">
                  $
                </span>
              ) : null}
              <code className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs">
                {agent.command}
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

        <div className="mx-auto aspect-square w-full max-w-[280px] opacity-90 sm:max-w-[360px] lg:max-w-[460px]">
          <HalftoneGlobe />
        </div>
      </div>
    </section>
  );
}
