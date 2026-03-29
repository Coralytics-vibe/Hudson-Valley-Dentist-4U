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
        primary: "#002060",
        secondary: "#4A90E2",
        accent: "#A8CF45",
        background: "#FBFBFB",
        text: "#111111",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        'soft': '0 4px 15px rgba(0, 32, 96, 0.08)',
        'elevate': '0 10px 25px rgba(0, 32, 96, 0.1)',
      }
    },
  },
  plugins: [],
};
export default config;
