import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  "#f0f4fa",
          100: "#d9e2f0",
          800: "#1e1e1e",
          900: "#111111",
        },
        gold: {
          400: "#d4a843",
          500: "#c8953a",
          600: "#a67c2e",
        },
        washi: "#f7f4ee",
        akane: "#9e2a2b",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
