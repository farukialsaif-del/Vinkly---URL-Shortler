"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/cn";

const FAQ_ITEMS = [
  {
    id: "free",
    question: `Is ${BRAND.name} free to use?`,
    answer: `Yes. Single URL shortening on ${BRAND.name} is completely free with no account required. Need bulk shortening and team features? Check out ${BRAND.name} Premium.`,
  },
  {
    id: "signup",
    question: "Do I need an account to shorten URLs?",
    answer:
      "No sign-up is needed for single links. Just paste your URL, click Shorten, and copy your new short link immediately.",
  },
  {
    id: "storage",
    question: 'Where is my "Your links" list stored?',
    answer:
      "Your recent links and click counts are saved locally in your browser's localStorage, so you stay in control and can copy or delete them anytime.",
  },
  {
    id: "safety",
    question: `How does ${BRAND.name} check submitted links?`,
    answer:
      "Every submitted URL is validated for proper http:// or https:// web protocols before a short slug is generated.",
  },
  {
    id: "devices",
    question: "Do short links work on mobile and desktop browsers?",
    answer: `Yes. ${BRAND.name} generates standard web URLs that redirect reliably across phones, tablets, and desktop browsers.`,
  },
] as const;

/**
 * Accessible FAQ accordion with smooth open/close height transitions.
 */
export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  function toggleItem(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      aria-labelledby="faq-heading"
      className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="mb-10 text-center">
        <h2
          id="faq-heading"
          className="font-display text-h2 font-extrabold tracking-[-0.03em] text-text"
        >
          Frequently asked questions
        </h2>
        <p className="mx-auto mt-2.5 max-w-[46ch] text-sm text-text-muted sm:text-base">
          Quick answers about how {BRAND.name} works.
        </p>
      </div>

      <div className="divide-y divide-border overflow-hidden rounded-card border border-border bg-surface shadow-card">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          const buttonId = `faq-trigger-${item.id}`;
          const panelId = `faq-panel-${item.id}`;

          return (
            <div key={item.id}>
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-text transition-colors hover:bg-surface-elevated/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/50 sm:px-6 sm:text-base cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-text-muted transition-transform duration-200",
                      isOpen && "rotate-180 text-accent"
                    )}
                    aria-hidden="true"
                  />
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={cn(
                  "grid transition-[grid-template-rows] duration-200 ease-out",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-4 text-sm leading-relaxed text-text-muted sm:px-6">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
