import { TbHeartFilled as Heart } from "react-icons/tb";

import { m } from "@/paraglide/messages.js";

const SPONSOR_URL = "https://github.com/sponsors/Marve10s";

function Ribbons() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
    >
      <defs>
        <linearGradient id="sponsor-ribbon-left" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#4c6a1a" />
          <stop offset="0.55" stopColor="#c6e853" />
          <stop offset="1" stopColor="#f28c60" />
        </linearGradient>
        <linearGradient id="sponsor-ribbon-right" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#f28c60" />
          <stop offset="0.5" stopColor="#f4d36b" />
          <stop offset="1" stopColor="#c6e853" />
        </linearGradient>
      </defs>
      <path
        d="M-60 120 C 120 60, 260 120, 250 260 S 150 470, 330 520"
        fill="none"
        stroke="url(#sponsor-ribbon-left)"
        strokeWidth="78"
        strokeLinecap="round"
      />
      <path
        d="M800 520 C 860 360, 980 380, 1010 240 S 1120 -10, 1270 40"
        fill="none"
        stroke="url(#sponsor-ribbon-right)"
        strokeWidth="78"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function SponsorBand() {
  return (
    <section className="relative isolate mt-24 overflow-hidden bg-[#1d140d] px-6 py-24 text-center sm:mt-32 sm:py-32">
      <Ribbons />
      <div className="home-band-grain absolute inset-0" />
      <div className="relative">
        <h2 className="text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-[#f7f1e3] sm:text-6xl">
          {m.homeSponsorTitle()}
          <br />
          <span className="text-[#f7f1e3]/70">{m.homeSponsorTitleB()}</span>
        </h2>
        <p className="mx-auto mt-5 max-w-md text-pretty text-base text-[#f7f1e3]/75 sm:text-lg">
          {m.homeSponsorBody()}
        </p>
        <a
          href={SPONSOR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-7 text-base font-semibold text-[#12130e] transition hover:-translate-y-px hover:opacity-90"
        >
          <Heart aria-hidden className="size-4" />
          {m.homeSponsorOnGithub()}
        </a>
      </div>
    </section>
  );
}
