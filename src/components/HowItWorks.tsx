import { ClipboardPaste, Share2, Wand2 } from "lucide-react";
import { Card } from "@/components/Card";

const STEPS = [
  {
    number: "01",
    title: "Paste",
    description: "Drop any long http or https web address into the box above.",
    Icon: ClipboardPaste,
  },
  {
    number: "02",
    title: "Shorten",
    description: "Click Shorten or press Enter to generate a compact link.",
    Icon: Wand2,
  },
  {
    number: "03",
    title: "Share",
    description: "Copy your clean short link in one click and share it anywhere.",
    Icon: Share2,
  },
] as const;

/**
 * "How it works" 3-step sequential section.
 */
export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="mb-10 text-center">
        <h2
          id="how-it-works-heading"
          className="font-display text-h2 font-extrabold tracking-[-0.03em] text-text"
        >
          How it works
        </h2>
        <p className="mx-auto mt-2.5 max-w-[46ch] text-sm text-text-muted sm:text-base">
          Three simple steps from a cluttered link to a clean URL.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {STEPS.map(({ number, title, description, Icon }) => (
          <Card
            key={number}
            className="flex flex-col justify-between transition-all duration-200 hover:-translate-y-[2px] hover:border-accent/35 hover:shadow-glow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex h-8 items-center rounded-pill border border-accent/25 bg-accent-soft px-3 font-mono text-xs font-semibold text-accent">
                {number}
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-control bg-surface-elevated text-accent">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-5">
              <h3 className="font-display text-h3 font-bold text-text">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                {description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
