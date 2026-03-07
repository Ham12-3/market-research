import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#5b2bee",
        "background-light": "#f6f6f8",
        "background-dark": "#0a0910",
        "surface-dark": "#151022",
        "border-dark": "#2c2839",
        "agent-bg": "#0a0910",
        "agent-surface": "#151022",
        "agent-surface-elevated": "#1a1528",
        "agent-border": "rgba(255,255,255,0.06)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Manrope", "ui-sans-serif", "system-ui"],
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        "2xl": "1rem",
        full: "9999px",
      },
      backdropBlur: {
        xs: "2px",
      },
      animation: {
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
        "step-active": "step-active 1.5s ease-in-out infinite",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        "step-active": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.8", transform: "scale(1.02)" },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};

export default config;

