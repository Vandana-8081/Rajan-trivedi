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
        ivory: "#f5f3ee",
        cream: "#f6ece2",
        tint: "#efeae1",
        ink: "#141414",
        "ink-soft": "#454545",
        muted: "#78716c",
        line: "#e5dfd5",
        sp: {
          red: "#e0262f",
          "red-dark": "#c51f28",
          crimson: "#7f1725",
          "crimson-deep": "#4a0a10",
          green: "#12a150",
          "green-dark": "#0d7a3c",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Rozha One", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Karma", "Segoe UI", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
