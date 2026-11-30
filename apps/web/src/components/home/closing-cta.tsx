import { Link } from "@tanstack/react-router";

import { m } from "@/paraglide/messages.js";

const BUILDER_SEARCH = { view: "command", file: "" } as const;

export default function ClosingCta() {
  return (
    <section className="mx-auto max-w-[calc(1576px+1.5rem)] px-2 pt-2 pb-2 sm:px-3 sm:pt-3 sm:pb-3">
      <div className="home-closing relative isolate overflow-hidden rounded-[28px] px-6 py-24 text-center sm:rounded-[36px] sm:py-32">
        <div aria-hidden className="home-closing-dots absolute inset-0 -z-10" />
        <h2 className="text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-5xl">
          {m.homeClosingTitle()}
          <br />
          {m.homeClosingTitleB()}
        </h2>
        <Link
          to="/new"
          search={BUILDER_SEARCH}
          className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-7 text-base font-semibold text-surface transition hover:-translate-y-px hover:opacity-90"
        >
          {m.homeOpenBuilder()}
        </Link>
      </div>
    </section>
  );
}
