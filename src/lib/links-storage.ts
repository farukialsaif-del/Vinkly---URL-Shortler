import { BRAND } from "@/lib/brand";

export interface StoredLink {
  code: string;
  shortUrl: string;
  originalUrl: string;
  clicks: number;
  createdAt: number;
}

export const LINKS_STORAGE_KEY = `${BRAND.storagePrefix}-links`;
export const LINKS_UPDATED_EVENT = `${BRAND.storagePrefix}:links-updated`;

/**
 * Loads saved links from localStorage safely on the client.
 */
export function loadStoredLinks(): StoredLink[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LINKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is StoredLink =>
        typeof item === "object" &&
        item !== null &&
        typeof item.code === "string" &&
        typeof item.shortUrl === "string" &&
        typeof item.originalUrl === "string" &&
        typeof item.clicks === "number"
    );
  } catch {
    return [];
  }
}

/**
 * Persists links to localStorage and notifies listeners.
 */
export function saveStoredLinks(links: StoredLink[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LINKS_STORAGE_KEY, JSON.stringify(links));
    window.dispatchEvent(new Event(LINKS_UPDATED_EVENT));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

/**
 * Prepends a newly shortened link (or moves an existing code to the top).
 */
export function addStoredLink(
  entry: Omit<StoredLink, "clicks" | "createdAt">
): StoredLink[] {
  const existing = loadStoredLinks().filter((item) => item.code !== entry.code);
  const next: StoredLink[] = [
    {
      ...entry,
      clicks: 0,
      createdAt: Date.now(),
    },
    ...existing,
  ];
  saveStoredLinks(next);
  return next;
}

/**
 * Increments the click count for a stored short link.
 */
export function incrementStoredLinkClick(code: string): StoredLink[] {
  const next = loadStoredLinks().map((item) =>
    item.code === code ? { ...item, clicks: item.clicks + 1 } : item
  );
  saveStoredLinks(next);
  return next;
}

/**
 * Removes a link by its short code from localStorage.
 */
export function removeStoredLink(code: string): StoredLink[] {
  const next = loadStoredLinks().filter((item) => item.code !== code);
  saveStoredLinks(next);
  return next;
}
