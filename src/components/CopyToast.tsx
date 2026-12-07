"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { TOAST_EVENT } from "@/lib/toast";
import { cn } from "@/lib/cn";

/**
 * Bottom-centered transient toast notification for copy feedback.
 */
export function CopyToast() {
  const [message, setMessage] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<{ message?: string }>).detail;
      const nextMessage = detail?.message ?? "Link copied";
      setMessage(nextMessage);
      setVisible(true);

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setVisible(false);
      }, 1800);
    };

    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 transition-all duration-200",
        visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      )}
    >
      <div className="inline-flex items-center gap-2 rounded-pill border border-success/35 bg-surface px-4 py-2 text-sm font-medium text-text shadow-card backdrop-blur-md">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-success-soft text-success">
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span>{message}</span>
      </div>
    </div>
  );
}
