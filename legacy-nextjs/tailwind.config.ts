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
        // JAC MediaLand Official Black & White Monochrome Palette
        bw: {
          pure: "#000000",       // Pure Pitch Black
          card: "#09090b",       // Ultra Dark Surface
          cardBorder: "#27272a", // Subtle Crisp Contrast Border
          surface: "#121214",    // Secondary Dark Surface
          hover: "#18181b",      // Hover State Dark
          muted: "#71717a",      // Muted Silver / Gray
          lightMuted: "#a1a1aa", // Light Muted Body Text
          lightBg: "#f4f4f5",    // Light Surface Zinc
          white: "#ffffff",      // Pure Stark White
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        "bw-glow": "0 0 25px -5px rgba(255, 255, 255, 0.12)",
        "bw-strong": "0 10px 30px -10px rgba(0, 0, 0, 0.9), 0 0 1px 1px rgba(255, 255, 255, 0.15)",
        "bw-card": "0 4px 20px -2px rgba(0, 0, 0, 0.7)",
      },
    },
  },
  plugins: [],
};
export default config;
