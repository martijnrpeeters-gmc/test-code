import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f7f8fa",
          100: "#eef0f4",
          200: "#d8dde6",
          300: "#b6bfd0",
          400: "#8893ab",
          500: "#5a6783",
          600: "#3d4865",
          700: "#2a334a",
          800: "#1c2336",
          900: "#0f1424",
        },
        accent: {
          DEFAULT: "#c8102e",
          dark: "#9a0c24",
        },
        good: "#16a34a",
        warn: "#d97706",
        bad: "#dc2626",
        mute: "#64748b",
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
