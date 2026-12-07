import * as React from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  mono?: boolean;
  error?: string;
}

/**
 * Reusable input field with 12px radius, 1px border, and soft accent focus glow.
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", mono = false, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          ref={ref}
          type={type}
          aria-invalid={error ? true : undefined}
          className={cn(
            "flex h-11 w-full rounded-control border bg-surface px-3.5 text-sm text-text placeholder:text-text-muted/70 transition-all duration-200 focus:outline-none focus:ring-2",
            error
              ? "border-error/70 focus:border-error focus:ring-error/20"
              : "border-border hover:border-border-strong focus:border-accent focus:ring-accent/20",
            mono && "font-mono",
            "disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          {...props}
        />
        {error && (
          <p
            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
            role="alert"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
