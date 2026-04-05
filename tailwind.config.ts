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
      colors: {
        surface: "#04132a",
        "on-surface-variant": "#c5c6ce",
        "surface-variant": "#27354d",
        background: "#04132a",
        primary: "#b8c7e5",
        secondary: "#edbca6",
        "on-background": "#d6e3ff",
        "surface-container-low": "#0c1c33",
        "surface-container-high": "#1c2a42",
        "primary-container": "#08182f",
        "surface-container": "#132030",
        "on-surface": "#d6e3ff",
        "on-primary": "#04132a",
        "on-secondary": "#04132a",
        error: "#ffb4ab",
        "error-container": "#93000a",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      fontFamily: {
        headline: ["var(--font-noto)", "serif"],
        body: ["var(--font-manrope)", "sans-serif"],
        label: ["var(--font-manrope)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
