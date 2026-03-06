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
        brand: {
          dark: "#000000",
          light: "#FFFFFF",
          accent: "#D4AF37", // Muted Gold
          cobalt: "#0047AB", // Electric Cobalt
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        kit: ["var(--font-kit)", "sans-serif"],
      },
      spacing: {
        '24': '6rem',
      },
    },
  },
  plugins: [],
};
export default config;
