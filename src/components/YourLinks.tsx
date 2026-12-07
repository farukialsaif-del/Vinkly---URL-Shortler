"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, CopyCheck, MousePointerClick, Trash2 } from "lucide-react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Pill } from "@/components/Pill";
import {
  LINKS_UPDATED_EVENT,
  incrementStoredLinkClick,
  loadStoredLinks,
  removeStoredLink,
  type StoredLink,
} from "@/lib/links-storage";
import { cn } from "@/lib/cn";
import { showToast } from "@/lib/toast";

/**
 * Tidy results list backed by localStorage with per-row copy, "Copy all", delete, and click counts.
 */
export function YourLinks() {
  const [links, setLinks] = useState<StoredLink[]>([]);
  const [mounted, setMounted] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const allTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const sync = () => setLinks(loadStoredLinks());
    sync();
    setMounted(true);

    window.addEventListener(LINKS_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(LINKS_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (allTimerRef.current) clearTimeout(allTimerRef.current);
    };
  }, []);

  async function handleCopy(link: StoredLink) {
    try {
      await navigator.clipboard.writeText(link.shortUrl);
      setCopiedCode(link.code);
      showToast("Link copied");
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopiedCode(null), 1600);
    } catch {
      // Clipboard access denied
    }
  }

  async function handleCopyAll() {
    if (links.length === 0) return;
    try {
      await navigator.clipboard.writeText(links.map((l) => l.shortUrl).join("\n"));
      setCopiedAll(true);
      showToast(`Copied ${links.length} ${links.length === 1 ? "link" : "links"}`);
      if (allTimerRef.current) clearTimeout(allTimerRef.current);
      allTimerRef.current = setTimeout(() => setCopiedAll(false), 1800);
    } catch {
      // Clipboard access denied
    }
  }

  function handleDelete(code: string) {
    setLinks(removeStoredLink(code));
  }

  function handleLinkOpen(code: string) {
    setLinks(incrementStoredLinkClick(code));
  }

  return (
    <section
      aria-labelledby="your-links-heading"
      className="mt-8 w-full max-w-2xl text-left"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2.5">
          <h2
            id="your-links-heading"
            className="font-display text-sm font-bold tracking-tight text-text uppercase"
          >
            Your links
          </h2>
          {mounted && links.length > 0 && (
            <Pill variant="neutral" className="px-2.5 py-0.5 text-[11px]">
              {links.length} {links.length === 1 ? "link" : "links"}
            </Pill>
          )}
        </div>

        {mounted && links.length > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleCopyAll}
            className={cn(
              "h-8 px-3 text-xs",
              copiedAll &&
                "border-success/40 bg-success-soft text-success hover:bg-success-soft"
            )}
          >
            {copiedAll ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copied all &#10003;</span>
              </>
            ) : (
              <>
                <CopyCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copy all</span>
              </>
            )}
          </Button>
        )}
      </div>

      {!mounted || links.length === 0 ? (
        <div className="rounded-card border border-dashed border-border-strong bg-surface/60 px-6 py-8 text-center text-sm text-text-muted">
          No links yet. Paste a long link above to create your first short URL.
        </div>
      ) : (
        <Card className="divide-y divide-border overflow-hidden p-0">
          {links.map((link) => {
            const isCopied = copiedCode === link.code;
            return (
              <div
                key={link.code}
                className="flex flex-col gap-3 px-4 py-3.5 transition-colors duration-150 hover:bg-surface-elevated/60 sm:flex-row sm:items-center sm:justify-between sm:px-5"
              >
                <div className="min-w-0 flex-1">
                  <a
                    href={link.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleLinkOpen(link.code)}
                    className="block truncate rounded-md py-0.5 font-mono text-sm font-semibold text-accent transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:text-base"
                  >
                    {link.shortUrl}
                  </a>
                  <p
                    className="mt-0.5 truncate font-mono text-xs text-text-muted"
                    title={link.originalUrl}
                  >
                    {link.originalUrl}
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-2 sm:justify-end">
                  <Pill variant="neutral" className="gap-1 px-2.5 py-0.5">
                    <MousePointerClick className="h-3 w-3" aria-hidden="true" />
                    <span>
                      {link.clicks} {link.clicks === 1 ? "click" : "clicks"}
                    </span>
                  </Pill>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(link)}
                      aria-label={isCopied ? "Copied short URL" : "Copy short URL"}
                      title={isCopied ? "Copied!" : "Copy short URL"}
                      className={cn(
                        "inline-flex h-10 items-center justify-center gap-1.5 rounded-control border border-border bg-surface px-3 text-xs font-medium text-text-muted transition-all duration-150 hover:border-border-strong hover:bg-surface-elevated hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:h-8 cursor-pointer",
                        isCopied &&
                          "border-success/40 bg-success-soft text-success"
                      )}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied &#10003;</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(link.code)}
                      aria-label="Delete short URL"
                      title="Delete short URL"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface text-text-muted transition-colors hover:border-error/40 hover:bg-error-soft hover:text-error focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error/40 sm:h-8 sm:w-8 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </Card>
      )}
    </section>
  );
}
