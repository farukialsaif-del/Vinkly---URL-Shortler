import * as React from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  glow?: boolean;
}

/**
 * Reusable surface container with 16px radius, 1px border, soft shadow, and optional glow.
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, elevated = false, glow = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-card border border-border p-6 shadow-card transition-all duration-200",
          elevated ? "bg-surface-elevated" : "bg-surface",
          glow && "shadow-glow",
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";
