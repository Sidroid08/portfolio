import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Dark navy / grey / subtle blue palette
        navy: {
          50: "#f4f6fb",
          100: "#e6eaf3",
          200: "#c6d0e4",
          300: "#9aabcd",
          400: "#6a80b0",
          500: "#475d8f",
          600: "#344770",
          700: "#26345a",
          800: "#1a2540",
          900: "#0f172a",
          950: "#080d1a",
        },
        accent: {
          // subtle blue accent
          50: "#eef4ff",
          100: "#dae6ff",
          200: "#bdd2ff",
          300: "#90b4ff",
          400: "#5d8cf7",
          500: "#3b6fe0",
          600: "#2856c2",
          700: "#22459d",
          800: "#213c80",
          900: "#203769",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
      },
    },
  },
  plugins: [],
};

export default config;
