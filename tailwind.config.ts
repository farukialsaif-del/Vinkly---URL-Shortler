import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        "surface-elevated": "var(--surface-elevated)",
        border: "var(--border)",
        "border-strong": "var(--border-strong)",
        text: "var(--text)",
        "text-muted": "var(--text-muted)",
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
          glow: "var(--accent-glow)",
          secondary: "var(--accent-secondary)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        display: ["var(--text-display)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        h1: ["var(--text-h1)", { lineHeight: "1.1", letterSpacing: "-0.03em" }],
        h2: ["var(--text-h2)", { lineHeight: "1.15", letterSpacing: "-0.03em" }],
        h3: ["var(--text-h3)", { lineHeight: "1.25", letterSpacing: "-0.02em" }],
        body: ["var(--text-body)", { lineHeight: "1.6" }],
        sm: ["var(--text-sm)", { lineHeight: "1.5" }],
        xs: ["var(--text-xs)", { lineHeight: "1.4" }],
      },
      borderRadius: {
        card: "var(--radius-card)",
        control: "var(--radius-control)",
        pill: "var(--radius-pill)",
      },
      boxShadow: {
        glow: "0 0 24px -4px var(--accent-glow)",
        "glow-sm": "0 0 14px -2px var(--accent-glow)",
        surface: "0 1px 0 0 var(--border), 0 8px 24px -12px rgba(0, 0, 0, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
