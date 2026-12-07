"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Crown, LogOut, Menu, User, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  AUTH_UPDATED_EVENT,
  fetchCurrentUser,
  notifyAuthChanged,
  type AuthUser,
} from "@/lib/auth-client";
import { cn } from "@/lib/cn";
import { showToast } from "@/lib/toast";

const BASE_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
] as const;

/**
 * Sticky top navigation bar with scroll-reactive bottom border,
 * desktop links, auth status/logout, highlighted Get Premium CTA, theme toggle, and mobile menu.
 */
export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  const mobileOpen = mobileOpenForPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let active = true;
    const syncUser = () => {
      fetchCurrentUser().then((nextUser) => {
        if (active) setUser(nextUser);
      });
    };
    syncUser();
    window.addEventListener(AUTH_UPDATED_EVENT, syncUser);
    return () => {
      active = false;
      window.removeEventListener(AUTH_UPDATED_EVENT, syncUser);
    };
  }, [pathname]);

  async function handleLogout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setMobileOpenForPath(null);
      notifyAuthChanged();
      showToast("Logged out");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  const navLinks = user
    ? BASE_NAV_LINKS
    : ([...BASE_NAV_LINKS, { href: "/login", label: "Login" }] as const);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 w-full border-b transition-all duration-200",
        scrolled || mobileOpen
          ? "border-border bg-bg/85 shadow-sm backdrop-blur-md"
          : "border-transparent bg-bg/60 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center rounded-control px-1 text-text transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
        >
          <BrandLogo />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex h-9 items-center rounded-control px-3.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
                  active
                    ? "bg-accent-soft text-accent"
                    : "text-text-muted hover:bg-surface-elevated hover:text-text"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {user && (
            <div className="hidden items-center gap-1.5 md:flex">
              <span
                title={user.email}
                className="inline-flex h-9 items-center gap-1.5 rounded-control border border-border bg-surface px-3 text-sm font-medium text-text"
              >
                <User className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span className="max-w-[140px] truncate">{user.name}</span>
              </span>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                aria-label="Log out"
                className="inline-flex h-9 items-center gap-1.5 rounded-control border border-border bg-surface px-3 text-sm font-medium text-text-muted transition-colors hover:border-border-strong hover:bg-surface-elevated hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:opacity-50 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Log out</span>
              </button>
            </div>
          )}

          <Link
            href="/pricing"
            className="bg-brand-gradient hidden h-9 items-center gap-1.5 rounded-control px-4 text-sm font-semibold text-accent-foreground shadow-glow-sm transition-all duration-200 hover:-translate-y-[1px] hover:shadow-glow hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg md:inline-flex"
          >
            <Crown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Get Premium</span>
          </Link>

          <ThemeToggle />

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() =>
              setMobileOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface text-text transition-colors hover:border-border-strong hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="animate-slide-in border-t border-border bg-surface/95 px-4 py-4 backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpenForPath(null)}
                  className={cn(
                    "flex min-h-[44px] items-center rounded-control px-3.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-accent-soft text-accent"
                      : "text-text-muted hover:bg-surface-elevated hover:text-text"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            {user && (
              <div className="mt-1 flex items-center justify-between rounded-control border border-border bg-surface-elevated/60 px-3.5 py-2.5">
                <span className="flex min-w-0 items-center gap-2 text-sm font-medium text-text">
                  <User className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span className="truncate">{user.name}</span>
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="inline-flex items-center gap-1.5 rounded-control border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-text-muted hover:text-text disabled:opacity-50 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Log out</span>
                </button>
              </div>
            )}
            <Link
              href="/pricing"
              onClick={() => setMobileOpenForPath(null)}
              className="bg-brand-gradient mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-control px-4 text-sm font-semibold text-accent-foreground shadow-glow-sm transition-all hover:brightness-110"
            >
              <Crown className="h-4 w-4" aria-hidden="true" />
              <span>Get Premium</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
