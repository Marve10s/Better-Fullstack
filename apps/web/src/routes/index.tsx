import { createFileRoute } from "@tanstack/react-router";

import AgentSection from "@/components/home/agent-section";
import BentoSection from "@/components/home/bento-section";
import ClosingCta from "@/components/home/closing-cta";
import Footer from "@/components/home/footer";
import { HERO_START_SCRIPT } from "@/components/home/hero-field";
import HeroSection from "@/components/home/hero-section";
import LaunchRadarStrip from "@/components/home/launch-radar-strip";
import SponsorBand from "@/components/home/sponsor-band";
import StatsBoard from "@/components/home/stats-board";
import TestimonialsSection from "@/components/home/testimonials-section";
import {
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_URL,
  DEFAULT_OG_IMAGE_WIDTH,
  DEFAULT_ROBOTS,
  DEFAULT_X_IMAGE_URL,
  canonicalUrl,
  getDefaultDescription,
} from "@/lib/seo/seo";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/")({
  head: () => {
    const title = m.homeSeoTitle();
    const description = getDefaultDescription();

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: DEFAULT_ROBOTS },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl("/") },
        { property: "og:image", content: DEFAULT_OG_IMAGE_URL },
        { property: "og:image:alt", content: DEFAULT_OG_IMAGE_ALT },
        { property: "og:image:width", content: String(DEFAULT_OG_IMAGE_WIDTH) },
        { property: "og:image:height", content: String(DEFAULT_OG_IMAGE_HEIGHT) },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: DEFAULT_X_IMAGE_URL },
        { name: "twitter:image:alt", content: DEFAULT_OG_IMAGE_ALT },
      ],
      links: [{ rel: "canonical", href: canonicalUrl("/") }],
      scripts: [{ children: HERO_START_SCRIPT }],
    };
  },
  component: HomePage,
});

function HomePage() {
  return (
    <main className="min-h-svh overflow-x-clip">
      <LaunchRadarStrip />
      <HeroSection />
      <BentoSection />
      <StatsBoard />
      <AgentSection />
      <TestimonialsSection />
      <SponsorBand />
      <ClosingCta />
      <Footer />
    </main>
  );
}
