"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Check, Crown, X } from "lucide-react";
import { Button } from "@/components/Button";
import { BRAND } from "@/lib/brand";

export interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
}

const PREMIUM_PERKS = [
  "Shorten up to 100 URLs in one batch",
  "Custom branded slugs & QR exports",
  "Detailed click analytics & link management",
] as const;

/**
 * Clean upgrade modal with blurred backdrop, Crown icon, title, and two action buttons.
 */
export function UpgradeModal({ open, onClose }: UpgradeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upgrade-modal-title"
    >
      {/* Blurred backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal card */}
      <div className="animate-slide-in relative z-10 w-full max-w-md rounded-card border border-border bg-surface p-6 shadow-glow sm:p-7">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-control text-text-muted transition-colors hover:bg-surface-elevated hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="bg-brand-gradient inline-flex h-12 w-12 items-center justify-center rounded-2xl text-accent-foreground shadow-glow-sm">
          <Crown className="h-6 w-6" aria-hidden="true" />
        </div>

        <h2
          id="upgrade-modal-title"
          className="mt-4 font-display text-xl font-bold text-text sm:text-2xl"
        >
          Unlock {BRAND.name} Premium
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-text-muted">
          Bulk link shortening is part of {BRAND.name} Premium. Upgrade to shorten lists of URLs in seconds and unlock team-ready tools.
        </p>

        <ul className="mt-5 space-y-2.5 text-sm text-text">
          {PREMIUM_PERKS.map((perk) => (
            <li key={perk} className="flex items-center gap-2.5">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>{perk}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="ghost"
            size="md"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Maybe later
          </Button>
          <Link
            href="/pricing"
            onClick={onClose}
            className="bg-brand-gradient inline-flex h-11 w-full items-center justify-center gap-2 rounded-control px-5 text-sm font-semibold text-accent-foreground shadow-glow-sm transition-all duration-200 hover:-translate-y-[1px] hover:shadow-glow hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:w-auto"
          >
            <Crown className="h-4 w-4" aria-hidden="true" />
            <span>Upgrade to {BRAND.name} Premium</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
