import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",
        surface: {
          DEFAULT: "hsl(var(--surface))",
          subtle: "hsl(var(--surface-subtle))",
          strong: "hsl(var(--surface-strong))"
        },
        brand: {
          DEFAULT: "hsl(var(--brand))",
          foreground: "hsl(var(--brand-foreground))",
          muted: "hsl(var(--brand-muted))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))"
        },
        status: {
          contacted: "hsl(var(--status-contacted))",
          noAnswer: "hsl(var(--status-no-answer))",
          refused: "hsl(var(--status-refused))",
          lead: "hsl(var(--status-lead))",
          cameraPresent: "hsl(var(--status-camera-present))"
        }
      },
      borderRadius: {
        sm: "calc(var(--radius) - 6px)",
        md: "calc(var(--radius) - 2px)",
        lg: "var(--radius)",
        xl: "calc(var(--radius) + 4px)"
      },
      boxShadow: {
        panel: "0 18px 48px -28px rgba(15, 23, 42, 0.32)",
        soft: "0 8px 24px -16px rgba(15, 23, 42, 0.2)"
      },
      spacing: {
        section: "1.5rem",
        gutter: "1.25rem"
      },
      maxWidth: {
        shell: "96rem"
      },
      fontFamily: {
        sans: ["IBM Plex Sans", "Segoe UI", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "SFMono-Regular", "monospace"]
      }
    }
  },
  plugins: []
};

export default config;

