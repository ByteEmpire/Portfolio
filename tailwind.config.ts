import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#0A0E14",
          secondary: "#111520",
          tertiary: "#1A1F2E",
        },
        text: {
          primary: "#E6E8EB",
          secondary: "#9CA3AF",
          tertiary: "#6B7280",
        },
        accent: {
          primary: "#3B82F6",
          hover: "#2563EB",
          glow: "rgba(59, 130, 246, 0.15)",
        },
        border: {
          primary: "#1F2937",
          secondary: "#374151",
        },
        success: "#10B981",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      fontSize: {
        hero: ["3.5rem", { lineHeight: "1.2", fontWeight: "700" }],
        "hero-mobile": ["2.5rem", { lineHeight: "1.2", fontWeight: "700" }],
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
      },
      animation: {
        "bounce-slow": "bounce 1.5s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
