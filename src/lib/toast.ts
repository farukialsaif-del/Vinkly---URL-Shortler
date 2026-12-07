import { BRAND } from "@/lib/brand";

export const TOAST_EVENT = `${BRAND.storagePrefix}:toast`;

/**
 * Triggers a transient bottom-screen toast notification.
 */
export function showToast(message: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: { message } }));
}
