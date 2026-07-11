import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#0B0B0F", // deep near-black background
          raised: "#131319", // page-level gradient companion
        },
        surface: {
          DEFAULT: "#15151D", // card surface
          hover: "#1C1C26",
          border: "#2A2A1F", // subtle gold-tinted border
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#F0DB86",
          dim: "#8A742A",
          glow: "rgba(212,175,55,0.35)",
        },
        ink: {
          DEFAULT: "#F5F3EC", // primary text
          muted: "#9B99A6", // secondary text
          faint: "#6B6975",
        },
        warn: {
          DEFAULT: "#E2725B", // amber-red warning tint
          bg: "rgba(226,114,91,0.12)",
        },
        good: {
          DEFAULT: "#34D399",
          bg: "rgba(52,211,153,0.12)",
        },
        bad: {
          DEFAULT: "#F0776B",
          bg: "rgba(240,119,107,0.12)",
        },
      },
      fontFamily: {
        arabic: ["var(--font-arabic)", "Tajawal", "Cairo", "sans-serif"],
        latin: ["var(--font-latin)", "Inter", "sans-serif"],
        display: ["var(--font-display)", "Lora", "serif"],
      },
      boxShadow: {
        goldGlow: "0 0 0 1px rgba(212,175,55,0.25), 0 8px 30px -8px rgba(212,175,55,0.25)",
        goldGlowStrong: "0 0 0 1px rgba(212,175,55,0.4), 0 0 40px 4px rgba(212,175,55,0.28)",
      },
      keyframes: {
        pulseRing: {
          "0%": { transform: "scale(0.85)", opacity: "0.9" },
          "70%": { transform: "scale(1.25)", opacity: "0" },
          "100%": { transform: "scale(1.25)", opacity: "0" },
        },
        fadeSlideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        pulseRing: "pulseRing 1.8s cubic-bezier(0.4,0,0.6,1) infinite",
        fadeSlideUp: "fadeSlideUp 0.45s ease-out both",
        shimmer: "shimmer 2.5s linear infinite",
      },
      backgroundImage: {
        spotlight:
          "radial-gradient(60% 50% at 50% 0%, rgba(212,175,55,0.10) 0%, rgba(11,11,15,0) 70%)",
        goldDiagonal:
          "linear-gradient(135deg, #1C1A12 0%, #3A2F14 45%, #8A742A 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
