import { motion } from "motion/react";
import { TbArrowUpRight as ArrowUpRight } from "react-icons/tb";

import type { Testimonial } from "@/components/home/testimonials-data";

import { ROW_1, ROW_2, ROW_3 } from "@/components/home/testimonials-data";
import { m } from "@/paraglide/messages.js";

const SHORT_REACTION_MAX_LENGTH = 28;
const COLUMN_COUNT = 5;
const SOURCE_URL = "https://app.daily.dev/posts/a42eCYoJk";
const REPO_URL = "https://github.com/Marve10s/Better-Fullstack";

const TESTIMONIALS = [...ROW_1, ...ROW_2, ...ROW_3].filter(
  (t) => t.gif || t.comment.length > SHORT_REACTION_MAX_LENGTH,
);
const CARD_BASE_HEIGHT = 140;
const CHARS_PER_LINE_HEIGHT = 0.7;
const MEDIA_HEIGHT = 430;

const estimatedHeight = (t: Testimonial) =>
  CARD_BASE_HEIGHT + t.comment.length * CHARS_PER_LINE_HEIGHT + (t.gif ? MEDIA_HEIGHT : 0);

const COLUMNS = TESTIMONIALS.reduce(
  (columns, testimonial) => {
    const shortest = columns.reduce((best, column) =>
      column.height < best.height ? column : best,
    );
    shortest.items.push(testimonial);
    shortest.height += estimatedHeight(testimonial);
    return columns;
  },
  Array.from({ length: COLUMN_COUNT }, () => ({ items: [] as Testimonial[], height: 0 })),
).map((column) => column.items);

const BUTTON =
  "inline-flex h-12 items-center gap-1.5 rounded-full border-2 border-ink px-6 text-base font-semibold transition";

function TestimonialCard({ testimonial, index }: { testimonial: Testimonial; index: number }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3) }}
      className="rounded-[22px] bg-[#fdfaf2] p-6 shadow-[0_1px_2px_rgb(27_26_23/0.05),0_12px_32px_-24px_rgb(27_26_23/0.35)] dark:bg-white/[0.05] dark:shadow-none dark:ring-1 dark:ring-white/[0.06]"
    >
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
    </motion.figure>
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
        <div className="flex justify-center gap-5">
          {COLUMNS.map((column, columnIndex) => (
            <div
              key={column[0]?.name ?? columnIndex}
              className="flex w-[min(84vw,clamp(300px,25vw,480px))] shrink-0 flex-col gap-5"
            >
              {column.map((testimonial, index) => (
                <TestimonialCard
                  key={`${testimonial.name}-${index}`}
                  testimonial={testimonial}
                  index={index}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
