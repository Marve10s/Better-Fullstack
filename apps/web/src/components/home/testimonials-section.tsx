import { useState } from "react";
import {
  TbArrowUpRight as ArrowUpRight,
  TbPlayerPauseFilled as Pause,
  TbPlayerPlayFilled as Play,
} from "react-icons/tb";

import type { Testimonial } from "@/components/home/testimonials-data";

import { ROW_1, ROW_2, ROW_3 } from "@/components/home/testimonials-data";
import { cn } from "@/lib/platform/utils";
import { m } from "@/paraglide/messages.js";

const SCROLL_PX_PER_SECOND = 22;
const SOURCE_URL = "https://app.daily.dev/posts/a42eCYoJk";
const REPO_URL = "https://github.com/Marve10s/Better-Fullstack";

const TESTIMONIALS = [...ROW_1, ...ROW_2, ...ROW_3];
const CARD_BASE_HEIGHT = 140;
const CHARS_PER_LINE_HEIGHT = 0.7;
const MIN_MEDIA_WIDTH = 252;
const WALL_HEIGHT = 760;

const estimatedHeight = ({ comment, gif }: Testimonial) =>
  CARD_BASE_HEIGHT +
  comment.length * CHARS_PER_LINE_HEIGHT +
  (gif ? (MIN_MEDIA_WIDTH * gif.height) / gif.width : 0);

const buildColumns = (count: number) =>
  TESTIMONIALS.reduce(
    (columns, testimonial) => {
      const shortest = columns.reduce((best, column) =>
        column.height < best.height ? column : best,
      );
      shortest.items.push(testimonial);
      shortest.height += estimatedHeight(testimonial);
      return columns;
    },
    Array.from({ length: count }, () => ({ items: [] as Testimonial[], height: 0 })),
  ).map((column, index) => {
    const loops = Math.max(1, Math.ceil(WALL_HEIGHT / column.height));
    return {
      items: column.items,
      copies: Array.from({ length: loops * 2 }, (_, copy) => copy),
      reverse: index % 2 === 1,
      style: {
        animationDuration: `${Math.round((column.height * loops) / SCROLL_PX_PER_SECOND)}s`,
      },
    };
  });

const LAYOUTS = [
  { count: 1, visibility: "flex px-4 md:hidden", width: "w-full max-w-md" },
  {
    count: 2,
    visibility: "hidden md:max-lg:flex",
    width: "w-[min(400px,calc((100vw-4.25rem)/2))]",
  },
  {
    count: 3,
    visibility: "hidden lg:max-[1920px]:flex",
    width: "w-[min(420px,calc((100vw-5.5rem)/3))]",
  },
  {
    count: 5,
    visibility: "hidden min-[1920px]:flex",
    width: "w-[min(480px,calc((100vw-8rem)/5))]",
  },
].map(({ count, visibility, width }) => ({
  count,
  visibility,
  width,
  columns: buildColumns(count),
}));

const BUTTON =
  "inline-flex h-12 items-center gap-1.5 rounded-full border-2 border-ink px-6 text-base font-semibold transition";

function TestimonialCard({ testimonial, paused }: { testimonial: Testimonial; paused: boolean }) {
  return (
    <figure className="rounded-[22px] bg-[#fdfaf2] p-6 shadow-[0_1px_2px_rgb(27_26_23/0.05),0_12px_32px_-24px_rgb(27_26_23/0.35)] dark:bg-white/[0.05] dark:shadow-none dark:ring-1 dark:ring-white/[0.06]">
      <figcaption className="flex items-center gap-3">
        <img
          src={testimonial.avatar}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="size-12 rounded-full bg-ink/5 object-cover"
        />
        <div className="min-w-0">
          <span className="block truncate text-[17px] font-semibold tracking-[-0.01em] text-ink">
            {testimonial.name}
          </span>
          <span className="block text-[15px] text-soft">daily.dev</span>
        </div>
      </figcaption>
      <blockquote className="mt-4 text-pretty text-[17px] leading-[1.6] text-ink">
        {testimonial.comment}
      </blockquote>
      {testimonial.gif ? (
        <picture>
          <source media="(prefers-reduced-motion: reduce)" srcSet={testimonial.gif.still} />
          <img
            src={paused ? testimonial.gif.still : testimonial.gif.src}
            alt=""
            width={testimonial.gif.width}
            height={testimonial.gif.height}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="mt-5 h-auto w-full rounded-2xl"
          />
        </picture>
      ) : null}
    </figure>
  );
}

export default function TestimonialsSection() {
  const [paused, setPaused] = useState(false);
  const togglePaused = () => setPaused((value) => !value);

  return (
    <section className="pt-24 sm:pt-36">
      <div className="mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-ink sm:text-6xl">
          {m.homeTestimonialsTitleA()} {m.homeTestimonialsTitleB()} {m.homeTestimonialsTitleC()}
        </h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={SOURCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BUTTON} bg-ink text-surface hover:opacity-90`}
          >
            {m.homeTestimonialsSource()}
            <ArrowUpRight aria-hidden className="size-4" />
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BUTTON} text-ink hover:bg-ink/5 dark:hover:bg-white/8`}
          >
            GitHub
          </a>
          <button
            type="button"
            onClick={togglePaused}
            aria-label={paused ? m.homeTestimonialsPlay() : m.homeTestimonialsPause()}
            className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-ink text-ink transition hover:bg-ink/5 motion-reduce:hidden dark:hover:bg-white/8"
          >
            {paused ? (
              <Play aria-hidden className="size-4" />
            ) : (
              <Pause aria-hidden className="size-4" />
            )}
          </button>
        </div>
      </div>

      <div
        data-paused={paused || undefined}
        className="home-testimonial-wall mt-14 max-h-[760px] overflow-hidden motion-reduce:max-h-none sm:mt-20"
      >
        {LAYOUTS.map((layout) => (
          <div key={layout.count} className={cn("justify-center gap-5", layout.visibility)}>
            {layout.columns.map((column) => (
              <div key={column.items[0]?.name} className={cn("shrink-0", layout.width)}>
                <div
                  className={cn(
                    "home-testimonial-column",
                    column.reverse ? "animate-scroll-down" : "animate-scroll-up",
                  )}
                  style={column.style}
                >
                  {column.copies.map((copy) => (
                    <div
                      key={copy}
                      aria-hidden={copy > 0 || undefined}
                      className={cn("flex flex-col gap-5 pb-5", copy > 0 && "motion-reduce:hidden")}
                    >
                      {column.items.map((testimonial) => (
                        <TestimonialCard
                          key={testimonial.name}
                          testimonial={testimonial}
                          paused={paused}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
