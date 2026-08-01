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
        background: "#080B11",
        surface: "#0F1420",
        "surface-border": "#1E2638",
        card: "#131926",
        primary: {
          50: "#ECFEFF",
          100: "#CFFAFE",
          500: "#06B6D4",
          600: "#0891B2",
          700: "#0E7490",
        },
        accent: {
          violet: "#8B5CF6",
          emerald: "#10B981",
          amber: "#F59E0B",
          rose: "#F43F5E",
        },
      },
      fontFamily: {
        mono: ["var(--font-jetbrains-mono)", "Courier New", "monospace"],
      },
      boxShadow: {
        glow: "0 0 20px -5px rgba(6, 182, 212, 0.3)",
        "glow-violet": "0 0 20px -5px rgba(139, 92, 246, 0.3)",
      },
      animation: {
        pulse_glow: "pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 15px rgba(6, 182, 212, 0.4)" },
          "50%": { opacity: "0.6", boxShadow: "0 0 5px rgba(6, 182, 212, 0.1)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
