import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import { BRAND } from "@/lib/brand";

/**
 * Minimal homepage placeholder using the central brand design system tokens.
 */
export function PlaceholderCard() {
  return (
    <Card className="w-full max-w-xl p-8">
      <Pill variant="accent" dot>
        Free URL Shortener
      </Pill>
      <h1 className="mt-4 text-h1 font-extrabold tracking-[-0.03em] text-text">
        {BRAND.name}
      </h1>
      <p className="mt-3 text-body text-text-muted">{BRAND.tagline}</p>
    </Card>
  );
}
