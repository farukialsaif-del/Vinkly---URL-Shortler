"use client";

import * as React from "react";
import { Card, type CardProps } from "@/components/Card";
import { cn } from "@/lib/cn";

/**
 * Bento card with a subtle cursor-following border and surface glow on hover.
 */
export function BentoCard({
  className,
  children,
  onMouseMove,
  ...props
}: CardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  }

  return (
    <Card
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={cn(
        "bento-glow-card group relative overflow-hidden transition-all duration-200 hover:border-accent/40 hover:shadow-glow-sm",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="bento-glow-layer pointer-events-none absolute -inset-px rounded-card opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </Card>
  );
}
