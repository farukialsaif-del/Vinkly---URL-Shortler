import * as React from "react";
import { cn } from "@/lib/cn";

export type PillVariant = "neutral" | "accent" | "success";

export interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: PillVariant;
  dot?: boolean;
}

const variantStyles: Record<PillVariant, string> = {
  neutral: "border-border bg-surface-elevated text-text-muted",
  accent: "border-accent/25 bg-accent-soft text-accent",
  success: "border-success/30 bg-success-soft text-success",
};

/**
 * Reusable pill badge with full radius and subtle 1px border.
 */
export function Pill({
  className,
  variant = "neutral",
  dot = false,
  children,
  ...props
}: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill border px-3 py-1 text-xs font-semibold tracking-tight",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            variant === "accent"
              ? "bg-accent"
              : variant === "success"
                ? "bg-success"
                : "bg-text-muted"
          )}
        />
      )}
      {children}
    </span>
  );
}
