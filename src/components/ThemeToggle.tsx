"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/cn";

type Theme = "dark" | "light";
const THEME_STORAGE_KEY = `${BRAND.storagePrefix}-theme`;

function applyThemeClass(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(theme);
}

/**
 * Manual theme toggle button for the navbar.
 * Defaults to light theme and persists user selection in localStorage.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as Theme | null;
    const initial: Theme =
      stored === "dark" || stored === "light" ? stored : "light";
    setTheme(initial);
    applyThemeClass(initial);
    setMounted(true);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "light" ? "dark" : "light";
    const root = document.documentElement;
    root.classList.add("theme-transition");
    setTheme(next);
    localStorage.setItem(THEME_STORAGE_KEY, next);
    applyThemeClass(next);
    window.setTimeout(() => {
      root.classList.remove("theme-transition");
    }, 220);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted
          ? `Switch to ${theme === "light" ? "dark" : "light"} mode`
          : "Toggle color theme"
      }
      title={
        mounted
          ? `Switch to ${theme === "light" ? "dark" : "light"} mode`
          : "Toggle color theme"
      }
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-control border border-border bg-surface text-text-muted transition-all duration-150 hover:border-border-strong hover:bg-surface-elevated hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 sm:h-9 sm:w-9 cursor-pointer",
        className
      )}
    >
      {mounted && theme === "dark" ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
