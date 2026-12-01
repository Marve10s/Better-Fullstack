import { TbArrowUpRight as ArrowUpRight } from "react-icons/tb";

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
const MEDIA_HEIGHT = 430;

const estimatedHeight = (t: Testimonial) =>
  CARD_BASE_HEIGHT + t.comment.length * CHARS_PER_LINE_HEIGHT + (t.gif ? MEDIA_HEIGHT : 0);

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
  ).map((column, index) => ({
    items: column.items,
    reverse: index % 2 === 1,
    style: { animationDuration: `${Math.round(column.height / SCROLL_PX_PER_SECOND)}s` },
  }));

const LAYOUTS = [
  { count: 1, visibility: "flex px-4 md:hidden", width: "w-full max-w-md" },
  { count: 2, visibility: "hidden md:flex lg:hidden", width: "w-[clamp(300px,42vw,400px)]" },
  { count: 3, visibility: "hidden lg:flex xl:hidden", width: "w-[clamp(300px,30vw,380px)]" },
  { count: 5, visibility: "hidden xl:flex", width: "w-[clamp(300px,25vw,480px)]" },
].map(({ count, visibility, width }) => ({
  count,
  visibility,
  width,
  columns: buildColumns(count),
}));

const BUTTON =
  "inline-flex h-12 items-center gap-1.5 rounded-full border-2 border-ink px-6 text-base font-semibold transition";

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="mb-5 rounded-[22px] bg-[#fdfaf2] p-6 shadow-[0_1px_2px_rgb(27_26_23/0.05),0_12px_32px_-24px_rgb(27_26_23/0.35)] dark:bg-white/[0.05] dark:shadow-none dark:ring-1 dark:ring-white/[0.06]">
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
        <img
          src={testimonial.gif}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="mt-5 w-full rounded-2xl"
        />
      ) : null}
    </figure>
  );
}

export default function TestimonialsSection() {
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
        </div>
      </div>

      <div className="home-testimonial-wall mt-14 max-h-[760px] overflow-hidden sm:mt-20">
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
                  {[0, 1].map((copy) => (
                    <div key={copy} aria-hidden={copy === 1 || undefined}>
                      {column.items.map((testimonial) => (
                        <TestimonialCard key={testimonial.name} testimonial={testimonial} />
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
