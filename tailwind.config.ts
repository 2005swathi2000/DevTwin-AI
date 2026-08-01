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
        background: "#070B14",
        "surface-dark": "#0B1220",
        card: "#111827",
        "card-hover": "#1F2937",
        border: "#20293A",
        "border-glow": "rgba(59, 130, 246, 0.4)",
        primary: {
          50: "#EFF6FF",
          100: "#DBEAFE",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
        },
        accent: {
          violet: "#8B5CF6",
          emerald: "#10B981",
          rose: "#EF4444",
          amber: "#F59E0B",
          cyan: "#06B6D4",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#94A3B8",
          muted: "#64748B",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        heading: ["Space Grotesk", "Sora", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "Monaco", "monospace"],
      },
      fontSize: {
        "hero": ["80px", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "section": ["46px", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "card-title": ["26px", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
        "body-lg": ["19px", { lineHeight: "1.6" }],
        "label": ["16px", { lineHeight: "1.5" }],
        "nav": ["17px", { lineHeight: "1.5" }],
        "btn": ["17px", { lineHeight: "1.4" }],
        "code": ["15px", { lineHeight: "1.6" }],
      },
      boxShadow: {
        glow: "0 0 35px -5px rgba(59, 130, 246, 0.4)",
        "glow-violet": "0 0 35px -5px rgba(139, 92, 246, 0.4)",
        "glow-emerald": "0 0 35px -5px rgba(16, 185, 129, 0.4)",
        glass: "0 12px 40px 0 rgba(0, 0, 0, 0.45)",
      },
      borderRadius: {
        "xl": "14px",
        "2xl": "20px",
        "3xl": "28px",
      },
    },
  },
  plugins: [],
};
export default config;
