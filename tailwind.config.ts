import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: {
          50: "#f6f5f7",
          100: "#edebf0",
          200: "#d4cddc",
          300: "#b9adc7",
          400: "#8e7ba5",
          500: "#69517f",
          600: "#573c6b",
          700: "#473058",
          800: "#362546",
          900: "#231731"
        }
      },
      fontFamily: {
        vazir: ["var(--font-vazir)", "system-ui", "sans-serif"],
        lora: ["var(--font-lora)", "serif"],
      },
      backgroundImage: {
        "subtle-floral": "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.6), transparent 60%), radial-gradient(circle at 80% 30%, rgba(255,255,255,0.4), transparent 65%), radial-gradient(circle at 50% 80%, rgba(255,255,255,0.35), transparent 55%)"
      }
    }
  },
  plugins: []
};

export default config;
