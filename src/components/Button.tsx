import * as React from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "ghost" | "secondary";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-gradient text-accent-foreground font-semibold shadow-glow-sm hover:shadow-glow hover:brightness-110 active:brightness-95",
  secondary:
    "border border-border bg-surface-elevated text-text font-medium hover:border-border-strong hover:bg-surface active:bg-surface-elevated",
  ghost:
    "border border-border bg-surface text-text font-medium hover:border-border-strong hover:bg-surface-elevated active:bg-surface",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

/**
 * Reusable button component with primary (indigo-blue gradient), secondary, and ghost variants.
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-control transition-all duration-200 hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-50 disabled:hover:translate-y-0 cursor-pointer",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
