"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Crown, Sparkles } from "lucide-react";
import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/cn";

const FREE_FEATURES = [
  "Unlimited single URL shortening",
  "Instant, reliable HTTP redirects",
  "Browser-local link history & click counts",
  "Automatic protocol & safety checks",
] as const;

const PREMIUM_FEATURES = [
  "Everything in Free, plus:",
  "Bulk shorten up to 100 URLs at once",
  "One-click Copy All & batch export",
  "Custom branded slugs & QR downloads",
  "Priority redirect routing & support",
] as const;

/**
 * Interactive Pricing comparison section with Monthly/Yearly toggle and gradient-bordered Premium card.
 */
export function PricingCards() {
  const [yearly, setYearly] = useState(true);
  const premiumPrice = yearly ? 7 : 9;

  return (
    <div className="w-full">
      {/* Billing toggle */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <span
          className={cn(
            "text-sm font-medium transition-colors",
            !yearly ? "text-text" : "text-text-muted"
          )}
        >
          Monthly
        </span>

        <button
          type="button"
          role="switch"
          aria-checked={yearly}
          aria-label="Toggle yearly billing"
          onClick={() => setYearly((prev) => !prev)}
          className="relative inline-flex h-7 w-12 shrink-0 items-center rounded-pill border border-border bg-surface-elevated p-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 cursor-pointer"
        >
          <span
            className={cn(
              "bg-brand-gradient inline-block h-5 w-5 rounded-full shadow-sm transition-transform duration-200",
              yearly ? "translate-x-5" : "translate-x-0"
            )}
          />
        </button>

        <span
          className={cn(
            "inline-flex items-center gap-2 text-sm font-medium transition-colors",
            yearly ? "text-text" : "text-text-muted"
          )}
        >
          <span>Yearly</span>
          <Pill variant="success" className="px-2.5 py-0.5 text-[11px]">
            Save 22%
          </Pill>
        </span>
      </div>

      {/* Pricing cards grid */}
      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 items-stretch gap-6 md:grid-cols-2 md:gap-8">
        {/* Free Tier */}
        <Card className="flex flex-col justify-between p-7 text-left sm:p-8">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-bold text-text">Free</h2>
              <Pill variant="neutral">Starter</Pill>
            </div>
            <p className="mt-2 text-sm text-text-muted">
              Everything you need for fast, everyday link shortening with no account required.
            </p>

            <div className="mt-6 flex items-baseline gap-1">
              <span className="font-display text-4xl font-extrabold tracking-tight text-text">
                $0
              </span>
              <span className="text-sm text-text-muted">/ month</span>
            </div>

            <ul className="mt-7 space-y-3 text-sm text-text">
              {FREE_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-surface-elevated text-text-muted">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/"
            className="mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-control border border-border bg-surface-elevated px-5 text-sm font-semibold text-text transition-all duration-200 hover:-translate-y-[1px] hover:border-border-strong hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
            <span>Start shortening free</span>
          </Link>
        </Card>

        {/* Vinkly Premium Tier with gradient border & subtle scale */}
        <div className="bg-brand-gradient relative rounded-card p-[1.5px] shadow-glow transition-transform duration-200 md:scale-[1.03]">
          <div className="flex h-full flex-col justify-between rounded-[14.5px] bg-surface p-7 text-left sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-text">
                  {BRAND.name} Premium
                </h2>
                <span className="bg-brand-gradient inline-flex items-center gap-1 rounded-pill px-3 py-1 text-xs font-bold text-accent-foreground shadow-glow-sm">
                  <Crown className="h-3 w-3" aria-hidden="true" />
                  <span>Most Popular</span>
                </span>
              </div>

              <p className="mt-2 text-sm text-text-muted">
                Built for creators, marketers, and teams who shorten and manage links at scale.
              </p>

              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-4xl font-extrabold tracking-tight text-text">
                  ${premiumPrice}
                </span>
                <span className="text-sm text-text-muted">
                  / month{yearly ? " (billed yearly)" : ""}
                </span>
              </div>

              <ul className="mt-7 space-y-3 text-sm text-text">
                {PREMIUM_FEATURES.map((feature, index) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span
                      className={cn(
                        "mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                        index === 0
                          ? "bg-accent-soft text-accent"
                          : "bg-success-soft text-success"
                      )}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className={index === 0 ? "font-semibold" : undefined}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/signup"
              className="bg-brand-gradient mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-control px-5 text-sm font-semibold text-accent-foreground shadow-glow-sm transition-all duration-200 hover:-translate-y-[1px] hover:shadow-glow hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              <Crown className="h-4 w-4" aria-hidden="true" />
              <span>Upgrade to {BRAND.name} Premium</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
