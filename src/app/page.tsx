import { ShieldCheck, Sparkles, Zap } from "lucide-react";
import { FaqSection } from "@/components/FaqSection";
import { HowItWorks } from "@/components/HowItWorks";
import { Pill } from "@/components/Pill";
import { UrlShortener } from "@/components/UrlShortener";
import { WhySection } from "@/components/WhySection";
import { YourLinks } from "@/components/YourLinks";
import { BRAND } from "@/lib/brand";

const TRUST_POINTS = [
  { label: "Free to use", Icon: Sparkles },
  { label: "Fast redirects", Icon: Zap },
  { label: "No login needed", Icon: ShieldCheck },
] as const;

export default function Home() {
  return (
    <main className="flex w-full flex-1 flex-col">
      {/* Hero + Shortener + Trust Points + Your links */}
      <section className="mx-auto flex w-full max-w-5xl flex-col items-center px-4 pt-12 pb-12 text-center sm:px-6 sm:pt-20 sm:pb-16">
        <Pill variant="accent" dot>
          {BRAND.name} &middot; Modern URL Shortener
        </Pill>

        <h1 className="animate-hero-enter mt-6 max-w-4xl font-display text-[clamp(2.35rem,1.5rem+3.4vw,4.25rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-text">
          Shorten long links in seconds with{" "}
          <span className="text-brand-gradient">{BRAND.name}</span>.
        </h1>

        <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-text-muted sm:text-lg">
          {BRAND.tagline} Clean, reliable short links built for teams, creators, and everyday sharing.
        </p>

        <div className="animate-hero-enter mt-10 flex w-full justify-center [animation-delay:60ms]">
          <UrlShortener />
        </div>

        {/* Three trust points */}
        <ul
          aria-label="Key benefits"
          className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm font-medium text-text-muted"
        >
          {TRUST_POINTS.map(({ label, Icon }) => (
            <li key={label} className="inline-flex items-center gap-1.5">
              <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>

        <YourLinks />
      </section>

      <HowItWorks />
      <WhySection />
      <FaqSection />
    </main>
  );
}
