import { Link2, ShieldCheck, Zap } from "lucide-react";
import { BentoCard } from "@/components/BentoCard";
import { BRAND } from "@/lib/brand";

const FEATURES = [
  {
    title: "Fast redirects",
    description:
      "Instant HTTP routing sends visitors straight to the destination with zero unnecessary hops.",
    Icon: Zap,
  },
  {
    title: "Secure by default",
    description:
      "Every submitted address is validated for safe web protocols before a short link is created.",
    Icon: ShieldCheck,
  },
  {
    title: "Clean, reliable links",
    description:
      "Short, readable links that look great in messages, bios, docs, and campaigns on every device.",
    Icon: Link2,
  },
] as const;

/**
 * Short features section highlighting speed, security, and clean links.
 */
export function WhySection() {
  return (
    <section
      aria-labelledby="why-brand-heading"
      className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="mb-10 text-center">
        <h2
          id="why-brand-heading"
          className="font-display text-h2 font-extrabold tracking-[-0.03em] text-text"
        >
          Built for clarity with {BRAND.name}
        </h2>
        <p className="mx-auto mt-2.5 max-w-[48ch] text-sm text-text-muted sm:text-base">
          Fast, secure, and uncluttered link shortening for everyday sharing.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {FEATURES.map(({ title, description, Icon }) => (
          <BentoCard key={title}>
            <div>
              <div className="bg-brand-gradient inline-flex h-10 w-10 items-center justify-center rounded-control text-accent-foreground shadow-glow-sm">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-h3 font-bold text-text">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                {description}
              </p>
            </div>
          </BentoCard>
        ))}
      </div>
    </section>
  );
}
