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
        card: "#111827",
        "card-hover": "#161E2E",
        border: "rgba(255, 255, 255, 0.08)",
        primary: {
          500: "#7C5CFC",
          600: "#6344E7",
          700: "#4F46E5",
        },
        brand: "#7C5CFC",
        accent: {
          violet: "#7C5CFC",
          indigo: "#4F46E5",
          emerald: "#10B981",
          rose: "#EF4444",
          amber: "#F59E0B",
          cyan: "#06B6D4",
        },
        text: {
          primary: "#F8FAFC",
          secondary: "#94A3B8",
          muted: "#64748B",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        heading: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "Monaco", "monospace"],
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(0, 0, 0, 0.3), 0 1px 2px -1px rgba(0, 0, 0, 0.2)",
        card: "0 4px 20px -2px rgba(0, 0, 0, 0.4)",
        glow: "0 0 25px -5px rgba(124, 92, 252, 0.3)",
      },
      borderRadius: {
        "xl": "14px",
        "2xl": "20px",
        "3xl": "24px",
      },
    },
  },
  plugins: [],
};
export default config;
