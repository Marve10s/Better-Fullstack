import type { ReactNode } from "react";

import { Link } from "@tanstack/react-router";

import logoLight from "@/assets/brand/bf-logo-ascii-light.png?no-inline";
import { requestLaunchRadarOpen } from "@/lib/content/launch-radar";
import { m } from "@/paraglide/messages.js";

const VIEW_WIDTH = 1600;
const BAND_COUNT = 13;
const BAND_STEP = 118;
const SAMPLE_STEP = 40;

const LINK =
  "group/link rounded-sm font-mono text-[11px] uppercase tracking-[0.2em] text-[#12130e] outline-none transition-colors hover:text-[#12130e] focus-visible:text-[#12130e]";
const SMALL = "font-mono text-[10px] uppercase tracking-[0.18em] text-[#12130e]";

const SOCIALS = [
  { label: () => "GitHub", href: "https://github.com/Marve10s/Better-Fullstack" },
  {
    label: () => "npm",
    href: "https://www.npmjs.com/package/create-better-fullstack?activeTab=readme",
  },
  { label: m.footerSponsor, href: "https://github.com/sponsors/Marve10s" },
] as const;

function waveY(band: number, x: number) {
  return -420 + band * BAND_STEP + 0.38 * x + 64 * Math.sin(x / 250 + band * 0.6);
}

function bandPath(band: number) {
  const xs = Array.from(
    { length: Math.ceil(VIEW_WIDTH / SAMPLE_STEP) + 3 },
    (_, index) => -SAMPLE_STEP + index * SAMPLE_STEP,
  );
  const point = (x: number, y: number) => `${x} ${Math.round(y * 10) / 10}`;
  const top = xs.map((x) => point(x, waveY(band, x)));
  const bottom = [...xs].reverse().map((x) => point(x, waveY(band + 1, x)));
  return `M${top.join(" L")} L${bottom.join(" L")} Z`;
}

const BANDS = Array.from({ length: BAND_COUNT }, (_, band) => bandPath(band));

function Waves() {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${VIEW_WIDTH} 900`}
      preserveAspectRatio="xMidYMid slice"
      className="home-footer-waves absolute inset-0 -z-10 size-full"
    >
      <defs>
        <linearGradient id="footer-band" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5f7c0c" />
          <stop offset="0.22" stopColor="#8db022" />
          <stop offset="0.62" stopColor="#c6e853" />
          <stop offset="0.9" stopColor="#e2f78f" />
          <stop offset="1" stopColor="#a9cc35" />
        </linearGradient>
      </defs>
      <rect width={VIEW_WIDTH} height="900" fill="#c6e853" />
      {BANDS.map((d) => (
        <path key={d} d={d} fill="url(#footer-band)" />
      ))}
    </svg>
  );
}

const BRACKET =
  "transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none";

function FooterLink({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      <span
        aria-hidden
        className={`${BRACKET} group-hover/link:-translate-x-2 group-focus-visible/link:-translate-x-2`}
      >
        [
      </span>
      <span className="relative px-1.5 py-0.5">
        <span
          aria-hidden
          className="absolute inset-0 origin-left scale-x-0 rounded-[3px] bg-[#12130e] transition-transform duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100 motion-reduce:transition-none"
        />
        <span className="relative transition-colors duration-300 group-hover/link:text-brand group-focus-visible/link:text-brand">
          {children}
        </span>
      </span>
      <span
        aria-hidden
        className={`${BRACKET} group-hover/link:translate-x-2 group-focus-visible/link:translate-x-2`}
      >
        ]
      </span>
    </span>
  );
}

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden text-[#12130e]">
      <Waves />
      <div aria-hidden className="home-footer-grain absolute inset-0 -z-10" />

      <div className="mx-auto grid min-h-[min(100svh,820px)] max-w-[1576px] grid-rows-[1fr_auto] gap-12 px-6 pt-20 pb-8 sm:px-12">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_auto_1fr]">
          <Link
            to="/"
            className="flex items-center gap-3 justify-self-center lg:justify-self-start"
          >
            <img src={logoLight} alt="" width={56} height={56} className="size-12 sm:size-14" />
            <span className="text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
              Better Fullstack
            </span>
          </Link>

          <nav aria-label={m.navHome()} className="justify-self-center">
            <ul className="flex flex-col items-center gap-5 text-center">
              <li>
                <Link to="/run-before-you-clone" className={LINK}>
                  <FooterLink>{m.navLiveRun()}</FooterLink>
                </Link>
              </li>
              <li>
                <Link to="/templates" className={LINK}>
                  <FooterLink>{m.navTemplates()}</FooterLink>
                </Link>
              </li>
              <li>
                <Link to="/compare" className={LINK}>
                  <FooterLink>{m.navCompare()}</FooterLink>
                </Link>
              </li>
              <li>
                <Link to="/guides" className={LINK}>
                  <FooterLink>{m.navGuides()}</FooterLink>
                </Link>
              </li>
              <li>
                <Link to="/docs" className={LINK}>
                  <FooterLink>{m.navDocs()}</FooterLink>
                </Link>
              </li>
              <li>
                <Link to="/blog" className={LINK}>
                  <FooterLink>{m.navBlog()}</FooterLink>
                </Link>
              </li>
              <li>
                <Link to="/changelog" className={LINK}>
                  <FooterLink>{m.footerChangelog()}</FooterLink>
                </Link>
              </li>
              <li>
                <Link to="/" hash="whats-new" onClick={requestLaunchRadarOpen} className={LINK}>
                  <FooterLink>{m.navUpdates()}</FooterLink>
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/Marve10s/Better-Fullstack/blob/main/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK}
                >
                  <FooterLink>{m.footerMitLicense()}</FooterLink>
                </a>
              </li>
            </ul>
          </nav>

          <p className="justify-self-center text-center text-4xl font-semibold tracking-[-0.045em] sm:text-5xl lg:justify-self-end lg:text-right lg:text-4xl xl:text-5xl">
            {m.footerMotto()}
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <ul className="flex gap-10">
            {SOCIALS.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${SMALL} relative transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-[#12130e] after:transition-transform after:duration-300 hover:text-[#12130e] hover:after:origin-left hover:after:scale-x-100 motion-reduce:after:transition-none`}
                >
                  {social.label()}
                </a>
              </li>
            ))}
          </ul>
          <p className={`${SMALL} text-center sm:pr-16 sm:text-right`}>
            © {new Date().getFullYear()} Better Fullstack · {m.footerInspiredBy()}{" "}
            <a
              href="https://github.com/AmanVarshney01/create-better-t-stack"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#12130e]"
            >
              Better T Stack
            </a>{" "}
            · {m.footerBuiltBy()}{" "}
            <a
              href="https://elkamali.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-[#12130e]"
            >
              Ibrahim Elkamali
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
