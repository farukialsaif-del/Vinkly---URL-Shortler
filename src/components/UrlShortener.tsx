"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  ExternalLink,
  Layers,
  Link2,
  Loader2,
  Lock,
} from "lucide-react";
import { Button } from "@/components/Button";
import { UpgradeModal } from "@/components/UpgradeModal";
import { cn } from "@/lib/cn";
import {
  addStoredLink,
  incrementStoredLinkClick,
} from "@/lib/links-storage";
import { showToast } from "@/lib/toast";
import { isValidHttpUrl } from "@/lib/url";

interface ShortenResult {
  code: string;
  shortUrl: string;
  originalUrl: string;
}

type ShortenerMode = "single" | "bulk";

/**
 * Interactive URL shortener card connected to POST /api/shorten,
 * featuring single-link shortening, rich result feedback, and Bulk Premium preview UI.
 */
export function UrlShortener() {
  const [mode, setMode] = useState<ShortenerMode>("single");
  const [url, setUrl] = useState("");
  const [bulkInput, setBulkInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ShortenResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = url.trim();

    if (!trimmed) {
      setError("Please paste a long URL to shorten.");
      return;
    }

    if (!isValidHttpUrl(trimmed)) {
      setError("Please enter a valid URL starting with http:// or https://.");
      return;
    }

    setError(null);
    setLoading(true);
    setCopied(false);

    try {
      const response = await fetch("/api/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(
          typeof data?.error === "string"
            ? data.error
            : "Something went wrong. Please try again."
        );
        return;
      }

      const shortened = data as ShortenResult;
      setResult(shortened);
      addStoredLink(shortened);
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleBulkSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setUpgradeOpen(true);
  }

  async function handleCopy() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
      showToast("Link copied");
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setError("Could not copy to clipboard. Please copy the link manually.");
    }
  }

  return (
    <>
      <div className="w-full max-w-2xl min-w-0">
        <div
          className={cn(
            "overflow-hidden rounded-card border border-border bg-surface p-4 shadow-card transition-all duration-200 sm:p-6",
            "focus-within:border-accent/50 focus-within:shadow-glow"
          )}
        >
          {/* Mode Tabs: Single vs Bulk (Premium) */}
          <div className="mb-4 flex items-center justify-between gap-2 border-b border-border pb-3">
            <div
              role="tablist"
              aria-label="Shortener mode"
              className="inline-flex rounded-control bg-surface-elevated p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "single"}
                onClick={() => {
                  setMode("single");
                  setError(null);
                }}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-[9px] px-3 text-xs font-semibold transition-all duration-150 cursor-pointer sm:text-sm",
                  mode === "single"
                    ? "bg-surface text-text shadow-sm"
                    : "text-text-muted hover:text-text"
                )}
              >
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Single URL</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={mode === "bulk"}
                onClick={() => {
                  setMode("bulk");
                  setError(null);
                }}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-[9px] px-3 text-xs font-semibold transition-all duration-150 cursor-pointer sm:text-sm",
                  mode === "bulk"
                    ? "bg-surface text-text shadow-sm"
                    : "text-text-muted hover:text-text"
                )}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Bulk</span>
                <span className="bg-brand-gradient inline-flex items-center gap-1 rounded-pill px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-accent-foreground">
                  <Crown className="h-2.5 w-2.5" aria-hidden="true" />
                  <span>Premium</span>
                </span>
              </button>
            </div>

            {mode === "bulk" && (
              <button
                type="button"
                onClick={() => setUpgradeOpen(true)}
                className="hidden items-center gap-1 text-xs font-semibold text-accent hover:underline sm:inline-flex cursor-pointer"
              >
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>Unlock bulk mode</span>
              </button>
            )}
          </div>

          {mode === "single" ? (
            <form onSubmit={handleSubmit} noValidate>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-text-muted"
                  >
                    <Link2 className="h-[18px] w-[18px]" />
                  </span>

                  <input
                    type="url"
                    value={url}
                    onChange={(e) => {
                      setUrl(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="https://example.com/very/long/url-to-shorten"
                    aria-label="Long URL"
                    aria-invalid={error ? true : undefined}
                    autoComplete="off"
                    spellCheck={false}
                    className={cn(
                      "h-12 w-full rounded-control border bg-surface-elevated/70 pl-11 pr-4 text-sm text-text placeholder:text-text-muted/70 transition-all duration-200 focus:bg-surface focus:outline-none focus:ring-2 sm:text-base",
                      error
                        ? "border-error/70 focus:border-error focus:ring-error/20"
                        : "border-border hover:border-border-strong focus:border-accent focus:ring-accent/20"
                    )}
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={loading}
                  className="h-12 w-full shrink-0 sm:w-auto sm:min-w-[140px]"
                >
                  {loading && (
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  <span>{loading ? "Shortening..." : "Shorten"}</span>
                </Button>
              </div>

              {error && (
                <div
                  role="alert"
                  className="animate-slide-in mt-3 flex items-center gap-2 rounded-control border border-error/25 bg-error-soft px-3.5 py-2.5 text-left text-sm font-medium text-error"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}
            </form>
          ) : (
            <form onSubmit={handleBulkSubmit} className="space-y-3 text-left">
              <div className="relative">
                <textarea
                  rows={4}
                  value={bulkInput}
                  onChange={(e) => setBulkInput(e.target.value)}
                  placeholder={"https://example.com/campaign-spring\nhttps://example.com/product-launch\nhttps://example.com/newsletter-issue-12"}
                  aria-label="Bulk URLs (one per line)"
                  className="w-full rounded-control border border-border bg-surface-elevated/70 p-3.5 font-mono text-xs text-text placeholder:text-text-muted/65 transition-all duration-200 hover:border-border-strong focus:border-accent focus:bg-surface focus:outline-none focus:ring-2 focus:ring-accent/20 sm:text-sm"
                />
              </div>
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <p className="flex items-center gap-1.5 text-xs text-text-muted">
                  <Lock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>Paste up to 100 URLs at once with Premium.</span>
                </p>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="w-full shrink-0 sm:w-auto"
                >
                  <Crown className="h-4 w-4" aria-hidden="true" />
                  <span>Shorten all</span>
                </Button>
              </div>
            </form>
          )}

          {mode === "single" && result && (
            <div className="animate-slide-in mt-5 rounded-control border border-accent/25 bg-surface-elevated/60 p-4 text-left">
              <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-success">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Your short link is ready</span>
              </div>

              <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={result.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => incrementStoredLinkClick(result.code)}
                  className="min-w-0 truncate rounded-md py-1 font-mono text-lg font-bold text-accent transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:py-0 sm:text-2xl"
                >
                  {result.shortUrl}
                </a>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={handleCopy}
                    className={cn(
                      "h-10 min-w-[108px] transition-all duration-200 sm:h-9",
                      copied &&
                        "border-success/40 bg-success-soft text-success hover:bg-success-soft"
                    )}
                  >
                    {copied ? (
                      <span className="animate-pop-check inline-flex items-center gap-1.5">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied &#10003;</span>
                      </span>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </Button>

                  <a
                    href={result.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => incrementStoredLinkClick(result.code)}
                    aria-label="Open short link in new tab"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-control border border-border bg-surface px-3.5 text-sm font-medium text-text transition-all duration-150 hover:border-border-strong hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:h-9"
                  >
                    <span>Open link</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <p
                className="mt-2.5 truncate font-mono text-xs text-text-muted sm:text-sm"
                title={result.originalUrl}
              >
                {result.originalUrl}
              </p>
            </div>
          )}
        </div>
      </div>

      <UpgradeModal open={upgradeOpen} onClose={() => setUpgradeOpen(false)} />
    </>
  );
}
