import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "#09090B",
        "surface-dark": "#111827",
        card: "#111827",
        "card-hover": "#161E2E",
        border: "rgba(255, 255, 255, 0.08)",
        brand: "#7C5CFC",
        accent: {
          violet: "#7C5CFC",
          emerald: "#10B981",
          rose: "#EF4444",
          amber: "#F59E0B",
          cyan: "#06B6D4",
        },
        text: {
          primary: "#F9FAFB",
          secondary: "#9CA3AF",
          muted: "#6B7280",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        heading: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "Monaco", "monospace"],
      },
      fontSize: {
        "dash-title": ["40px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "sec-title": ["28px", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        "card-title": ["16px", { lineHeight: "1.3" }],
        "body-md": ["15px", { lineHeight: "1.5" }],
        "metric": ["42px", { lineHeight: "1.0", letterSpacing: "-0.03em" }],
        "lbl": ["13px", { lineHeight: "1.4" }],
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(0, 0, 0, 0.3), 0 1px 2px -1px rgba(0, 0, 0, 0.2)",
        card: "0 4px 20px -2px rgba(0, 0, 0, 0.5)",
      },
      borderRadius: {
        "xl": "14px",
        "2xl": "18px",
      },
    },
  },
  plugins: [],
};
export default config;
