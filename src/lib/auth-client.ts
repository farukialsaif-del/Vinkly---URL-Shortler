import { BRAND } from "@/lib/brand";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export const AUTH_UPDATED_EVENT = `${BRAND.storagePrefix}:auth-updated`;

/**
 * Dispatches an in-tab event so navigation and auth-aware components refresh session state.
 */
export function notifyAuthChanged(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(AUTH_UPDATED_EVENT));
}

/**
 * Fetches the currently signed-in user from /api/auth/me, or null if signed out.
 */
export async function fetchCurrentUser(): Promise<AuthUser | null> {
  try {
    const response = await fetch("/api/auth/me", {
      method: "GET",
      cache: "no-store",
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { user?: AuthUser | null };
    return data.user ?? null;
  } catch {
    return null;
  }
}
