import type { Config } from "tailwindcss";

/**
 * Studio Multi-Pop design tokens (from the "figma" design system artifact).
 * Monochrome chrome (black ink on white canvas) + one pastel colour block per story section.
 */
const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-geist)", "Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Helvetica", "Arial", "sans-serif"],
        mono: ["var(--font-geist-mono)", "JetBrains Mono", "SF Mono", "Menlo", "monospace"],
      },
      fontSize: {
        "display-xl": ["86px", { lineHeight: "1", letterSpacing: "-1.72px", fontWeight: "340" }],
        "display-lg": ["64px", { lineHeight: "1.1", letterSpacing: "-0.96px", fontWeight: "340" }],
        "display-md": ["48px", { lineHeight: "1.05", letterSpacing: "-0.96px", fontWeight: "340" }],
        headline: ["26px", { lineHeight: "1.35", letterSpacing: "-0.26px", fontWeight: "540" }],
        subhead: ["26px", { lineHeight: "1.35", letterSpacing: "-0.26px", fontWeight: "340" }],
        "card-title": ["24px", { lineHeight: "1.45", fontWeight: "700" }],
        "body-lg": ["20px", { lineHeight: "1.4", letterSpacing: "-0.14px", fontWeight: "330" }],
        body: ["18px", { lineHeight: "1.45", letterSpacing: "-0.26px", fontWeight: "320" }],
        "body-sm": ["16px", { lineHeight: "1.45", letterSpacing: "-0.14px", fontWeight: "330" }],
        button: ["20px", { lineHeight: "1.4", letterSpacing: "-0.1px", fontWeight: "480" }],
        eyebrow: ["18px", { lineHeight: "1.3", letterSpacing: "0.54px", fontWeight: "400" }],
        "eyebrow-sm": ["14px", { lineHeight: "1.3", letterSpacing: "0.5px", fontWeight: "400" }],
        caption: ["12px", { lineHeight: "1", letterSpacing: "0.6px", fontWeight: "400" }],
      },
      fontWeight: {
        light: "320",
        book: "340",
        medium: "480",
        semibold: "540",
      },
      colors: {
        // Studio Multi-Pop
        ink: "#000000",
        canvas: "#ffffff",
        hairline: "#e6e6e6",
        "hairline-soft": "#f1f1f1",
        "surface-soft": "#f7f7f5",
        block: {
          lime: "#dceeb1",
          lilac: "#c5b0f4",
          cream: "#f4ecd6",
          pink: "#efd4d4",
          mint: "#c8e6cd",
          coral: "#f3c9b6",
          navy: "#1f1d3d",
        },
        magenta: "#ff3d8b",
        success: "#1ea64a",

        // shadcn bridge (kept so existing primitives keep working)
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
      },
      spacing: {
        hair: "1px",
        section: "96px",
      },
      borderRadius: {
        xs: "2px",
        sm: "6px",
        md: "8px",
        lg: "24px",
        xl: "32px",
        pill: "50px",
      },
      boxShadow: {
        soft: "0 4px 16px rgba(0,0,0,0.06)",
      },
      maxWidth: {
        content: "1280px",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
