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
        "light-background": "#F5F2EB",
        "light-surface": "#F5F2EB",
        "light-surface-elevated": "#EDE8DE",
        "light-pill-active": "#E4DDD0",
        "light-primary": "#1C1A18",
        "light-on-primary": "#F5F2EB",
        "light-on-surface": "#1C1A18",
        "light-on-surface-variant": "#524E49",
        "light-outline": "#6E6861",
        "light-outline-variant": "#DDD6C9",
        "light-accent-teal": "#0F5257",
        "light-accent-blue": "#1D6396",
        "light-accent-plum": "#5E3A58",
        "dark-background": "#121110",
        "dark-surface": "#121110",
        "dark-surface-elevated": "#1C1A18",
        "dark-pill-active": "#2E2625",
        "dark-primary": "#F5F2EC",
        "dark-on-primary": "#121110",
        "dark-on-surface": "#F5F2EC",
        "dark-on-surface-variant": "#B5AFA7",
        "dark-outline": "#8A847C",
        "dark-outline-variant": "#292623",
        "dark-accent-teal": "#5EEAD4",
        "dark-accent-blue": "#7DD3FC",
        "dark-accent-plum": "#E9B8DF",
      },
      fontFamily: {
        display: ["var(--font-newsreader)", "Georgia", "serif"],
        body: ["var(--font-jakarta)", "var(--font-inter)", "sans-serif"],
        label: ["var(--font-jakarta)", "var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-lg": [
          "44px",
          {
            lineHeight: "48px",
            letterSpacing: "-0.02em",
            fontWeight: "500",
          },
        ],
        "display-mobile": [
          "34px",
          {
            lineHeight: "38px",
            letterSpacing: "-0.02em",
            fontWeight: "500",
          },
        ],
        "heading-serif": [
          "24px",
          {
            lineHeight: "30px",
            letterSpacing: "-0.015em",
            fontWeight: "500",
          },
        ],
        "heading-serif-mobile": [
          "22px",
          {
            lineHeight: "28px",
            letterSpacing: "-0.015em",
            fontWeight: "500",
          },
        ],
        "body-narrative": [
          "18px",
          {
            lineHeight: "30px",
            letterSpacing: "-0.005em",
            fontWeight: "400",
          },
        ],
        "body-narrative-mobile": [
          "17px",
          {
            lineHeight: "28px",
            letterSpacing: "-0.005em",
            fontWeight: "400",
          },
        ],
        "body-md": [
          "15px",
          { lineHeight: "24px", letterSpacing: "0em", fontWeight: "400" },
        ],
        "title-sm": [
          "16px",
          { lineHeight: "24px", letterSpacing: "-0.01em", fontWeight: "600" },
        ],
        "label-md": [
          "14px",
          { lineHeight: "20px", letterSpacing: "0em", fontWeight: "500" },
        ],
        "label-xs": [
          "11px",
          { lineHeight: "14px", letterSpacing: "0em", fontWeight: "500" },
        ],
        "mono-xs": [
          "12px",
          { lineHeight: "18px", letterSpacing: "0em", fontWeight: "400" },
        ],
      },
      spacing: {
        "gutter-xs": "6px",
        "gutter-sm": "10px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "48px",
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "10px",
        full: "9999px",
      },
      transitionDuration: {
        "state-change": "140ms",
      },
    },
  },
  plugins: [],
};

export default config;
