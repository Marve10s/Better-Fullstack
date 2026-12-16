import { useInView } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";

import { useProjectStats } from "@/components/home/hero-stats";
import { getLocaleDateTag } from "@/lib/i18n/locales";
import { cn } from "@/lib/platform/utils";
import { HOME_COMBINATIONS_METRICS, HOME_FEATURE_OPTIONS } from "@/lib/project/home-display-data";
import { OPTION_ENTRY_COUNT } from "@/lib/project/project-stats";
import { m } from "@/paraglide/messages.js";
import { getLocale } from "@/paraglide/runtime.js";

const FLAP_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const SUPERSCRIPT = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const MIN_COLUMNS = 24;
const SETTLE_BASE_MS = 260;
const SETTLE_PER_COLUMN_MS = 28;
const SETTLE_PER_ROW_MS = 90;
const SWAP_MS = 70;
const FLIP_RUN_MS = 3200;
const TRIAL_TICK_MS = 60;
const STILL_TRIAL_TICK_MS = 1000;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const { totalScientific, yearsAtOneMillisecondScientific, universeLifetimesScientific } =
  HOME_COMBINATIONS_METRICS;

type Scientific = { mantissa: string | number; exponent: string | number };
type Row = { label: string; value: string };

const superscript = (value: string | number) =>
  String(value).replace(/\d/g, (digit) => SUPERSCRIPT[Number(digit)] ?? digit);
const scientific = ({ mantissa, exponent }: Scientific) =>
  `${Number(mantissa).toLocaleString(getLocaleDateTag(getLocale()), {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}×10${superscript(exponent)}`;
const grouped = (value: number) => value.toLocaleString(getLocaleDateTag(getLocale()));

const rows = (): Row[] => [
  {
    label: m.homeLayerLanguageEcosystems(),
    value: grouped(HOME_FEATURE_OPTIONS.ecosystems.length),
  },
  { label: m.homeLayerFrontendFrameworks(), value: grouped(HOME_FEATURE_OPTIONS.frontend.length) },
  { label: m.homeLayerBackendFrameworks(), value: grouped(HOME_FEATURE_OPTIONS.backend.length) },
  { label: m.homeLayerDatabaseOrms(), value: grouped(HOME_FEATURE_OPTIONS.orm.length) },
  { label: m.homeLayerAuthProviders(), value: grouped(HOME_FEATURE_OPTIONS.auth.length) },
  { label: m.homeLayerAiIntegrations(), value: grouped(HOME_FEATURE_OPTIONS.ai.length) },
  { label: m.homeStatsOptions(), value: grouped(OPTION_ENTRY_COUNT) },
  { label: m.homeBoardStacks(), value: scientific(totalScientific) },
];

function boardCells(rows: Row[]) {
  const columns = Math.max(
    MIN_COLUMNS,
    ...rows.map(
      (row) => Array.from(row.label.toUpperCase()).length + Array.from(row.value).length + 3,
    ),
  );
  const cells = rows.map((row) => {
    const label = Array.from(row.label.toUpperCase());
    const value = Array.from(row.value);
    const line = Array<string>(columns).fill(" ");
    label.forEach((char, index) => (line[index + 1] = char));
    value.forEach((char, index) => (line[columns - value.length - 1 + index] = char));
    return line.map((char, column) => ({ char, isValue: column >= columns - value.length - 1 }));
  });
  return { columns, cells };
}

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useStill() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

function useElapsed(running: boolean, until: number) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!running) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      setElapsed(Math.max(0, now - start));
      if (now - start < until) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, until]);

  return elapsed;
}

function TrialCounter() {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref);
  const still = useStill();
  const [tried, setTried] = useState(0);
  const startRef = useRef(0);

  useEffect(() => {
    if (!inView) return;
    if (!startRef.current) startRef.current = performance.now();
    const timer = window.setInterval(
      () => setTried(Math.floor(performance.now() - startRef.current)),
      still ? STILL_TRIAL_TICK_MS : TRIAL_TICK_MS,
    );
    return () => window.clearInterval(timer);
  }, [inView, still]);

  return (
    <span ref={ref} className="font-semibold tabular-nums text-brand">
      {grouped(tried)}
    </span>
  );
}

function Board({
  board,
  elapsed,
  inView,
  still,
}: {
  board: ReturnType<typeof boardCells>;
  elapsed: number;
  inView: boolean;
  still: boolean;
}) {
  return (
    <div aria-hidden className="hidden [container-type:inline-size] sm:block">
      {board.cells.map((line, rowIndex) => (
        <div
          key={line.map((cell) => cell.char).join("")}
          className="mb-[0.55cqw] grid gap-[0.4cqw]"
          style={{ gridTemplateColumns: `repeat(${board.columns}, minmax(0, 1fr))` }}
        >
          {line.map((cell, column) => {
            const settleAt =
              SETTLE_BASE_MS + column * SETTLE_PER_COLUMN_MS + rowIndex * SETTLE_PER_ROW_MS;
            const flipping = !still && cell.char.trim() !== "" && elapsed < settleAt;
            const glyph = flipping
              ? FLAP_GLYPHS[
                  Math.floor(elapsed / SWAP_MS + column * 7 + rowIndex * 3) % FLAP_GLYPHS.length
                ]
              : cell.char;
            return (
              <span
                key={column}
                className={cn(
                  "home-flap flex aspect-[3/4] items-center justify-center rounded-[0.45cqw] font-mono font-semibold leading-none [font-size:calc(100cqw/var(--flap-columns)*0.6)]",
                  cell.isValue ? "text-[#f3f7e4]" : "text-[#8f957f]",
                  flipping && "text-brand",
                )}
                style={{ "--flap-columns": board.columns } as CSSProperties}
              >
                {inView || still ? glyph : ""}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default function StatsBoard() {
  const stats = useProjectStats();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const reducedMotion = useStill();
  const elapsed = useElapsed(inView && !reducedMotion, FLIP_RUN_MS);
  const layers = rows();
  const board = boardCells(layers);

  const live = stats
    ? [
        { label: m.homeStatsDownloads(), value: grouped(stats.npm.downloads) },
        { label: m.homeStatsStars(), value: grouped(stats.github.stars) },
        { label: m.homeStatsMergedPrs(), value: grouped(stats.github.mergedPRs) },
      ]
    : [];

  return (
    <section className="mx-auto max-w-[calc(1576px+1.5rem)] px-2 pt-2 sm:px-3 sm:pt-3">
      <div className="home-grain-fill dark relative overflow-hidden rounded-[28px] bg-[#0d0e0b] px-4 py-14 text-ink sm:rounded-[36px] sm:px-10 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
            {m.homeBoardTitle()}
          </h2>
          <ul className="mt-5 flex min-h-8 flex-wrap items-center justify-center gap-2">
            {live.map((item) => (
              <li
                key={item.label}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1 text-sm text-soft"
              >
                <span className="font-semibold tabular-nums text-ink">{item.value}</span>
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <div ref={ref} className="mx-auto mt-10 max-w-5xl sm:mt-14">
          <dl className="grid gap-px overflow-hidden rounded-2xl bg-white/8 sm:sr-only">
            {layers.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 bg-[#121310] px-4 py-3"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-soft">
                  {row.label}
                </dt>
                <dd className="font-mono text-lg font-semibold tabular-nums">{row.value}</dd>
              </div>
            ))}
          </dl>
          <Board board={board} elapsed={elapsed} inView={inView} still={reducedMotion} />

          <p className="mt-6 text-center font-mono text-xs leading-relaxed text-soft sm:text-sm">
            {m.homeCombosRate()} <TrialCounter /> {m.homeCombosTried()} ·{" "}
            {scientific(yearsAtOneMillisecondScientific)} {m.homeCombosYearsToGo()} ·{" "}
            {scientific(universeLifetimesScientific)} {m.homeUniverseLifetimes()}
          </p>
        </div>
      </div>
    </section>
  );
}
