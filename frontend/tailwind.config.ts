import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bw: {
          pure: "#000000",
          card: "#09090b",
          cardBorder: "#27272a",
          surface: "#121214",
          hover: "#18181b",
          muted: "#71717a",
          lightMuted: "#a1a1aa",
          lightBg: "#f4f4f5",
          white: "#ffffff",
        },
      },
      fontFamily: {
        heading: ["Manrope", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
      boxShadow: {
        "bw-glow": "0 0 25px -5px rgba(255, 255, 255, 0.15)",
        "bw-card": "0 4px 20px -2px rgba(0, 0, 0, 0.7)",
      },
    },
  },
  plugins: [],
} satisfies Config;
