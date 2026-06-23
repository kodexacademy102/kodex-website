import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0A1F44",
        cyan: "#00D4FF",
        electric: "#007BFF"
      },
      fontFamily: {
        arabic: ["var(--font-cairo)", "Tahoma", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 48px rgba(0, 212, 255, 0.25)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(0,212,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
