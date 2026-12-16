import type { ReactNode } from "react";

import { Link } from "@tanstack/react-router";
import { TbArrowUpRight as ArrowUpRight, TbCheck as Check } from "react-icons/tb";

import { TechIcon } from "@/components/ui/tech-icon";
import { cn } from "@/lib/platform/utils";
import { HOME_FEATURE_OPTIONS } from "@/lib/project/home-display-data";
import { m } from "@/paraglide/messages.js";

const BUILDER_SEARCH = { view: "command", file: "" } as const;
const CARD = "flex flex-col overflow-hidden rounded-[28px] bg-surface-raised sm:rounded-[32px]";
const LINK =
  "inline-flex w-fit items-center gap-1 text-sm font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4 transition hover:decoration-ink";
const WINDOW =
  "overflow-hidden rounded-2xl border border-ink/10 bg-surface/95 shadow-[0_30px_60px_-30px_rgb(27_26_23/0.55)] dark:border-white/10";

const STACK = [
  { group: m.homeMockFrontend, id: "tanstack-start", name: "TanStack Start" },
  { group: m.homeMockBackend, id: "hono", name: "Hono" },
  { group: () => "ORM", id: "drizzle", name: "Drizzle" },
  { group: m.homeMockDatabase, id: "postgres", name: "Postgres" },
  { group: m.homeMockAuth, id: "better-auth", name: "Better Auth" },
  { group: m.homeMockPayments, id: "stripe", name: "Stripe" },
] as const;

const cliLines = () => [
  { mark: "$", text: "bun create better-fullstack@latest", strong: true },
  { mark: "◇", text: `${m.homeMockProjectName()} · my-app` },
  { mark: "◇", text: `${m.homeMockFrontend()} · TanStack Start` },
  { mark: "◇", text: `${m.homeMockBackend()} · Hono` },
  { mark: "◇", text: `${m.homeMockDatabase()} · Postgres + Drizzle` },
  { mark: "✔", text: m.homeMockProjectReady({ path: "./my-app" }), done: true },
];

const MCP_TOOLS = ["bfs_check_compatibility", "bfs_plan_project", "bfs_create_project"];

function WindowBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-ink/10 px-3 py-2 dark:border-white/10">
      <span className="size-2 rounded-full bg-ink/15 dark:bg-white/20" />
      <span className="size-2 rounded-full bg-ink/15 dark:bg-white/20" />
      <span className="size-2 rounded-full bg-ink/15 dark:bg-white/20" />
      <span className="ml-2 font-mono text-[10px] text-soft">{title}</span>
    </div>
  );
}

function Art({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn("home-bento-art relative isolate overflow-hidden rounded-[20px]", className)}
    >
      {children}
    </div>
  );
}

function BuilderMock() {
  return (
    <div className={cn(WINDOW, "w-full max-w-[560px]")}>
      <WindowBar title="better-fullstack.dev/new" />
      <div className="grid grid-cols-1 gap-1.5 p-3 min-[420px]:grid-cols-2 sm:grid-cols-3">
        {STACK.map((part) => (
          <div
            key={part.id}
            className="flex items-center gap-2 rounded-xl bg-ink/[0.04] px-2.5 py-2 dark:bg-white/[0.05]"
          >
            <TechIcon techId={part.id} name={part.name} className="size-5 shrink-0" />
            <div className="min-w-0">
              <p className="truncate font-mono text-[9px] uppercase tracking-[0.14em] text-soft">
                {part.group()}
              </p>
              <p className="truncate text-xs font-semibold text-ink">{part.name}</p>
            </div>
            <Check aria-hidden className="ml-auto size-3.5 shrink-0 text-ink dark:text-brand" />
          </div>
        ))}
      </div>
      <div className="mx-3 mb-3 flex items-center gap-2 rounded-xl bg-ink px-3 py-2 font-mono text-[10px] text-surface dark:bg-black/60 dark:text-ink">
        <span className="opacity-60">$</span>
        <span className="truncate">
          bun create better-fullstack@latest --frontend tanstack-start --backend hono --orm drizzle
        </span>
      </div>
    </div>
  );
}

function CliMock() {
  return (
    <div className="rounded-2xl bg-[#12130e] p-4 font-mono text-[11px] leading-6 text-[#e9edd9] shadow-[0_24px_48px_-28px_rgb(0_0_0/0.7)]">
      {cliLines().map((line) => (
        <p key={line.text} className="flex gap-2">
          <span className={line.done ? "text-brand" : "text-white/40"}>{line.mark}</span>
          <span
            className={cn(
              "min-w-0 truncate",
              line.strong && "font-semibold",
              line.done && "text-brand",
            )}
          >
            {line.text}
          </span>
        </p>
      ))}
    </div>
  );
}

function McpMock() {
  return (
    <div className={cn(WINDOW, "p-3 text-xs")}>
      <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ink px-3 py-2 text-surface dark:bg-white/90 dark:text-[#12130e]">
        {m.homeMockMcpPrompt()}
      </p>
      <div className="mt-2 flex flex-wrap gap-1">
        {MCP_TOOLS.map((tool) => (
          <span
            key={tool}
            className="inline-flex items-center gap-1 rounded-full bg-brand/25 px-2 py-0.5 font-mono text-[10px] text-ink"
          >
            <Check aria-hidden className="size-3" />
            {tool}
          </span>
        ))}
      </div>
      <p className="mt-2 max-w-[90%] rounded-2xl rounded-bl-md bg-ink/[0.05] px-3 py-2 text-ink dark:bg-white/[0.06]">
        {m.homeMockMcpReply()}
      </p>
    </div>
  );
}

function LanguagesMock() {
  return (
    <div className="grid grid-cols-4 gap-1.5">
      {HOME_FEATURE_OPTIONS.ecosystems.map((language) => (
        <div
          key={language.id}
          className="flex min-w-0 flex-col items-center gap-1.5 overflow-hidden rounded-2xl bg-surface/80 px-1 py-2.5 dark:bg-white/[0.06]"
        >
          <TechIcon techId={language.id} name={language.name} className="size-6" />
          <span className="max-w-full truncate text-center text-[10px] font-medium text-ink">
            {language.name}
          </span>
        </div>
      ))}
    </div>
  );
}

function SmallCard({
  title,
  body,
  link,
  art,
}: {
  title: string;
  body: string;
  link: ReactNode;
  art: ReactNode;
}) {
  return (
    <article className={cn(CARD, "gap-5 p-5 sm:p-6")}>
      <div>
        <h3 className="text-lg font-semibold tracking-[-0.02em] text-ink">{title}</h3>
        <p className="mt-1.5 text-pretty text-sm leading-relaxed text-soft">{body}</p>
        <div className="mt-3">{link}</div>
      </div>
      <Art className="mt-auto p-4 sm:p-5">{art}</Art>
    </article>
  );
}

export default function BentoSection() {
  return (
    <section className="mx-auto max-w-[calc(1576px+1.5rem)] px-2 pt-24 sm:px-3 sm:pt-32">
      <div className="mx-auto max-w-3xl px-2 text-center">
        <h2 className="text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-ink sm:text-5xl lg:text-6xl">
          {m.homeBentoTitle()}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-soft sm:text-lg">
          {m.homeBentoBody()}
        </p>
      </div>

      <div className="mt-10 grid gap-2 sm:mt-14 sm:gap-3">
        <article className={cn(CARD, "gap-6 p-5 sm:p-6 lg:grid lg:grid-cols-[0.75fr_1.6fr]")}>
          <div className="flex flex-col justify-center lg:py-6 lg:pl-4">
            <h3 className="text-balance text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
              {m.homeBentoBuilderTitle()}
            </h3>
            <p className="mt-3 max-w-sm text-pretty text-base leading-relaxed text-soft">
              {m.homeBentoBuilderBody()}
            </p>
            <Link to="/new" search={BUILDER_SEARCH} className={cn(LINK, "mt-5")}>
              {m.homeOpenBuilder()}
              <ArrowUpRight aria-hidden className="size-4" />
            </Link>
          </div>
          <Art className="flex min-h-72 items-center justify-center p-5 sm:p-10">
            <BuilderMock />
          </Art>
        </article>

        <div className="grid gap-2 sm:gap-3 lg:grid-cols-3">
          <SmallCard
            title={m.homeBentoCliTitle()}
            body={m.homeBentoCliBody()}
            link={
              <a href="/docs/cli/create" className={LINK}>
                {m.homeBentoCliLink()}
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            }
            art={<CliMock />}
          />
          <SmallCard
            title={m.homeBentoMcpTitle()}
            body={m.homeBentoMcpBody()}
            link={
              <a href="/docs/ai/mcp" className={LINK}>
                {m.homeBentoMcpLink()}
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            }
            art={<McpMock />}
          />
          <SmallCard
            title={m.homeBentoLanguagesTitle({ count: HOME_FEATURE_OPTIONS.ecosystems.length })}
            body={m.homeBentoLanguagesBody()}
            link={
              <Link to="/templates" className={LINK}>
                {m.homeBentoLanguagesLink()}
                <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            }
            art={<LanguagesMock />}
          />
        </div>
      </div>
    </section>
  );
}
