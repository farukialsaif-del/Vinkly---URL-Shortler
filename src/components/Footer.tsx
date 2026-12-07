import { cacheLife } from "next/cache";
import Link from "next/link";
import { BRAND } from "@/lib/brand";

async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

/**
 * Clean footer with Pricing, Terms, Privacy, Contact links and copyright notice.
 */
export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="mt-auto w-full border-t border-border bg-surface/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-text-muted sm:flex-row sm:px-6">
        <p className="text-xs sm:text-sm">
          &copy; {year} {BRAND.name}. All rights reserved.
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
          <Link
            href="/pricing"
            className="inline-flex min-h-[44px] items-center rounded-md px-1.5 transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            Pricing
          </Link>
          <Link
            href="/terms"
            className="inline-flex min-h-[44px] items-center rounded-md px-1.5 transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            Terms
          </Link>
          <Link
            href="/privacy"
            className="inline-flex min-h-[44px] items-center rounded-md px-1.5 transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            Privacy
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded-md px-1.5 transition-colors hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
          >
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
