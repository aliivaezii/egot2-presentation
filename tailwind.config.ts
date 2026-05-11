import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-lato)", "Lato", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          navy:   "#0E2841",
          blue:   "#156082",
          steel:  "#1a3a52",
          accent: "#E97132",
          light:  "#e8f3fa",
        },
      },
    },
  },
  plugins: [],
};

export default config;
