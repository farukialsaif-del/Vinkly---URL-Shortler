import { Pill } from "@/components/Pill";
import { PricingCards } from "@/components/PricingCards";
import { BRAND } from "@/lib/brand";

export default function PricingPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center px-4 py-14 text-center sm:px-6 sm:py-20">
      <Pill variant="accent" dot>
        Simple, transparent pricing
      </Pill>

      <h1 className="mt-5 font-display text-h1 font-extrabold tracking-[-0.03em] text-text">
        Start free, upgrade to{" "}
        <span className="text-brand-gradient">{BRAND.name} Premium</span> anytime
      </h1>

      <p className="mt-3 max-w-[52ch] text-base text-text-muted">
        Shorten single links free forever, or unlock bulk shortening and team workflows with {BRAND.name} Premium.
      </p>

      <PricingCards />
    </main>
  );
}
