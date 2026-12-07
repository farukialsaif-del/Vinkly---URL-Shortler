import { BRAND, splitBrandWordmark } from "@/lib/brand";
import { cn } from "@/lib/cn";

export interface BrandLogoProps {
  className?: string;
}

/**
 * Brand logo with a crisp indigo-to-blue "V" link badge and two-tone wordmark
 * ("Vin" in normal text color, "kly" in accent color).
 */
export function BrandLogo({ className }: BrandLogoProps) {
  const [prefix, suffix] = splitBrandWordmark(BRAND.name);

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className="bg-brand-gradient inline-flex h-8 w-8 items-center justify-center rounded-xl shadow-glow-sm"
      >
        <svg
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M5 6.5 L11.2 18.2 C11.6 19 12.4 19 12.8 18.2 L14.5 14.8"
            stroke="#ffffff"
          />
          <path
            d="M19 6.5 L12.8 18.2 C12.4 19 11.6 19 11.2 18.2 L9.5 14.8"
            stroke="#dbeafe"
          />
        </svg>
      </span>
      <span className="font-display text-xl font-extrabold tracking-[-0.03em] text-text">
        {prefix}
        {suffix && <span className="text-accent">{suffix}</span>}
      </span>
    </span>
  );
}
