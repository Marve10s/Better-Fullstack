import { Link } from "@tanstack/react-router";
import { Fragment, useRef, useState } from "react";
import {
  TbArrowNarrowRight as ArrowNarrowRight,
  TbCheck as Check,
  TbCopy as Copy,
  TbAppWindow as AppWindow,
  TbDeviceMobile as DeviceMobile,
  TbServer as Server,
  TbStack2 as Stack,
} from "react-icons/tb";

import type { LikedByPerson } from "@/components/home/testimonials-data";

import HeroField from "@/components/home/hero-field";
import { CONTRIBUTORS, LIKED_BY } from "@/components/home/testimonials-data";
import { TechIcon } from "@/components/ui/tech-icon";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/platform/utils";
import { PACKAGE_MANAGER_COMMANDS } from "@/lib/project/home-display-data";
import { m } from "@/paraglide/messages.js";

const PMS = ["bun", "pnpm", "npm", "yarn"] as const;
type PM = (typeof PMS)[number];

/**
 * A shape names what you are building. The CLI then asks which language or
 * platform and only the questions that shape needs, so no stack choice is
 * hidden behind the short command.
 */
const SHAPES = [
  {
    id: "fullstack",
    label: m.homeStarterShapeFullstack,
    icon: Stack,
    flags: "",
  },
  {
    id: "frontend",
    label: m.homeStarterShapeFrontend,
    icon: AppWindow,
    flags: "--shape frontend",
  },
  {
    id: "backend",
    label: m.homeStarterShapeBackend,
    icon: Server,
    flags: "--shape backend",
  },
  {
    id: "mobile",
    label: m.homeStarterShapeMobile,
    icon: DeviceMobile,
    flags: "--shape mobile",
  },
] as const;

type ShapeId = (typeof SHAPES)[number]["id"];

const BUILDER_SEARCH = { view: "command", file: "" } as const;
const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface-raised";

function PmIcon({ entry, active }: { entry: PM; active: boolean }) {
  return (
    <TechIcon
      techId={entry}
      name={entry}
      loading="eager"
      className={cn(
        "size-4 transition",
        !active && "opacity-55 grayscale group-hover/pm:opacity-100 group-hover/pm:grayscale-0",
      )}
    />
  );
}

function HeroBackdrop() {
  return (
    <div
      aria-hidden
      className="home-hero-art pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <HeroField />
      <div className="home-hero-grain absolute inset-0" />
    </div>
  );
}

function AvatarRow({
  people,
  label,
  profileUrl,
}: {
  people: LikedByPerson[];
  label: string;
  profileUrl: (handle: string) => string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ul className="isolate flex -space-x-2.5" aria-label={label}>
        {people.map((person) => (
          <li
            key={person.handle}
            className="relative transition-transform hover:z-10 hover:-translate-y-1"
          >
            <Tooltip delay={80}>
              <TooltipTrigger
                render={
                  <a
                    href={profileUrl(person.handle)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${person.name} - @${person.handle}`}
                    className="block rounded-full outline-none focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface-raised"
                  />
                }
              >
                <img
                  src={person.avatar}
                  alt=""
                  referrerPolicy="no-referrer"
                  className={cn(
                    "size-8 rounded-full border-2 border-surface-raised bg-surface object-cover shadow-sm sm:size-9",
                    person.invertDark && "dark:bg-white dark:p-0.5",
                  )}
                />
              </TooltipTrigger>
              <TooltipContent
                side="top"
                sideOffset={12}
                className="min-w-44 rounded-2xl px-3.5 py-3 text-left"
              >
                <span className="block text-sm font-semibold tracking-[-0.01em]">
                  {person.name}
                </span>
                <span className="mt-0.5 block text-xs text-background/65">@{person.handle}</span>
                <span className="mt-2 block border-t border-background/20 pt-2 text-xs text-background/75">
                  {person.role}
                </span>
              </TooltipContent>
            </Tooltip>
          </li>
        ))}
      </ul>
      <p className="text-sm font-medium text-ink">{label}</p>
    </div>
  );
}

export default function HeroSection() {
  const [shape, setShape] = useState<ShapeId>("fullstack");
  const [pm, setPm] = useState<PM>("bun");
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  const flags = SHAPES.find((entry) => entry.id === shape)?.flags ?? "";
  const command = [PACKAGE_MANAGER_COMMANDS[pm], flags].filter(Boolean).join(" ");
  const copied = copiedCommand === command;
  const copyTimer = useRef(0);
  const copyToken = useRef(0);

  const clearCopied = () => {
    copyToken.current += 1;
    window.clearTimeout(copyTimer.current);
    setCopiedCommand(null);
  };

  const copy = () => {
    copyToken.current += 1;
    const token = copyToken.current;
    navigator.clipboard.writeText(command).then(
      () => {
        if (token !== copyToken.current) return;
        window.clearTimeout(copyTimer.current);
        setCopiedCommand(command);
        copyTimer.current = window.setTimeout(() => setCopiedCommand(null), 1600);
        return;
      },
      () => {},
    );
  };

  return (
    <section className="home-hero-enter px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="home-hero relative isolate mx-auto flex min-h-[min(calc(100svh-4.5rem),1040px)] max-w-[1576px] flex-col overflow-hidden rounded-[28px] bg-surface-raised text-ink sm:rounded-[36px]">
        <HeroBackdrop />

        <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 pt-14 pb-[clamp(7rem,14vw,13rem)] text-center sm:px-8 sm:pt-16 xl:mx-0 xl:w-[52%] xl:max-w-none xl:items-start xl:py-20 xl:pl-[clamp(3rem,6vw,7rem)] xl:pr-0 xl:text-left">
          <h1
            style={{ animationDelay: "0.15s" }}
            className="hero-rise text-balance text-[44px] font-semibold leading-[1.02] tracking-[-0.045em] sm:text-7xl lg:text-[84px] xl:text-[clamp(64px,5.6vw,84px)]"
          >
            <span className="block">{m.homeStarterTitleA()}</span>
            <span className="block">{m.homeStarterTitleB()}</span>
          </h1>

          <p
            style={{ animationDelay: "0.27s" }}
            className="hero-rise mt-6 max-w-xl whitespace-pre-line text-pretty text-base leading-relaxed text-soft sm:mt-7 sm:text-lg"
          >
            {m
              .homeStarterSubtitle()
              .split("→")
              .map((part, index) => (
                <Fragment key={part}>
                  {index > 0 && (
                    <ArrowNarrowRight
                      aria-hidden
                      className="mx-1 inline size-5 align-middle stroke-[2.25] text-ink"
                    />
                  )}
                  {part.split(/(MCP)/).map((chunk, chunkIndex) =>
                    chunk === "MCP" ? (
                      <a
                        key={`${chunk}-${chunkIndex}`}
                        href="/docs/ai/mcp"
                        className="font-medium text-ink underline decoration-brand decoration-2 underline-offset-4"
                      >
                        {chunk}
                      </a>
                    ) : (
                      <Fragment key={`${chunk}-${chunkIndex}`}>{chunk}</Fragment>
                    ),
                  )}
                </Fragment>
              ))}
          </p>

          <div
            style={{ animationDelay: "0.37s" }}
            className="hero-rise mt-8 flex w-full justify-center sm:mt-10 xl:justify-start"
          >
            <Link
              to="/new"
              search={BUILDER_SEARCH}
              className={cn(
                "inline-flex h-13 w-full max-w-sm items-center justify-center rounded-full bg-ink px-8 text-base font-semibold text-surface transition hover:-translate-y-px hover:opacity-90 active:translate-y-0 sm:h-14 sm:w-auto sm:text-[17px]",
                FOCUS_RING,
              )}
            >
              {m.homeOpenBuilder()}
            </Link>
          </div>

          <div
            style={{ animationDelay: "0.47s" }}
            className="hero-rise mt-5 w-full max-w-2xl rounded-[26px] border border-ink/10 bg-surface/60 p-2 text-left shadow-[0_24px_48px_-28px_rgb(27_26_23/0.45)] backdrop-blur-xl dark:border-white/12"
          >
            <div className="grid grid-cols-2 gap-1 sm:grid-cols-4">
              {SHAPES.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => {
                    if (entry.id === shape) return;
                    clearCopied();
                    setShape(entry.id);
                  }}
                  aria-pressed={shape === entry.id}
                  className={cn(
                    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    FOCUS_RING,
                    shape === entry.id
                      ? "bg-brand text-[#0a0a0a]"
                      : "text-soft hover:bg-ink/5 hover:text-ink dark:hover:bg-white/8",
                  )}
                >
                  <entry.icon aria-hidden className="size-4 stroke-[1.75]" />
                  {entry.label()}
                </button>
              ))}
            </div>

            <div className="mt-2 flex items-center gap-3 rounded-[18px] bg-ink/[0.06] py-2 pr-2 pl-4 dark:bg-white/[0.06]">
              <span aria-hidden className="shrink-0 font-mono text-sm text-soft">
                $
              </span>
              <code className="no-scrollbar min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs sm:text-sm">
                {PACKAGE_MANAGER_COMMANDS[pm]}
                {flags && <span className="font-semibold"> {flags}</span>}
              </code>
              <div className="hidden items-center gap-0.5 sm:flex">
                {PMS.map((entry) => (
                  <button
                    key={entry}
                    type="button"
                    onClick={() => {
                      if (entry === pm) return;
                      clearCopied();
                      setPm(entry);
                    }}
                    aria-pressed={pm === entry}
                    aria-label={entry}
                    title={entry}
                    className={cn(
                      "group/pm flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors",
                      FOCUS_RING,
                      pm === entry
                        ? "bg-surface shadow-sm"
                        : "hover:bg-ink/5 dark:hover:bg-white/8",
                    )}
                  >
                    <PmIcon entry={entry} active={pm === entry} />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={copy}
                aria-label={copied ? m.navCommandCopied() : m.homeCopyCommand()}
                className={cn(
                  "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface text-ink shadow-sm transition active:scale-95",
                  FOCUS_RING,
                )}
              >
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
              </button>
            </div>

            <div className="mt-2 flex items-center justify-center gap-0.5 sm:hidden">
              {PMS.map((entry) => (
                <button
                  key={entry}
                  type="button"
                  onClick={() => {
                    if (entry === pm) return;
                    clearCopied();
                    setPm(entry);
                  }}
                  aria-pressed={pm === entry}
                  aria-label={entry}
                  title={entry}
                  className={cn(
                    "group/pm flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors",
                    FOCUS_RING,
                    pm === entry ? "bg-ink/10 dark:bg-white/12" : "",
                  )}
                >
                  <PmIcon entry={entry} active={pm === entry} />
                </button>
              ))}
            </div>
          </div>

          <div
            style={{ animationDelay: "0.57s" }}
            className="hero-rise mt-9 flex flex-col items-center gap-3 xl:items-start"
          >
            <AvatarRow
              people={LIKED_BY}
              label={m.homeLikedOnX()}
              profileUrl={(handle) => `https://x.com/${handle}`}
            />
            <AvatarRow
              people={CONTRIBUTORS}
              label={m.homeBuiltByContributors()}
              profileUrl={(handle) => `https://github.com/${handle}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
