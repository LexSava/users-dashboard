import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        nunito: ["var(--font-nunito)", "sans-serif"],
      },
      colors: {
        bg: {
          primary: "var(--color-bg-primary)",
          secondary: "var(--color-bg-secondary)",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
        },
        accent: {
          purple: "var(--color-accent-purple)",
          "purple-hover": "var(--color-accent-purple-hover)",
        },
      },
      backgroundColor: {
        "bg-primary": "var(--color-bg-primary)",
        "bg-secondary": "var(--color-bg-secondary)",
        "accent-purple": "var(--color-accent-purple)",
        "accent-purple-hover": "var(--color-accent-purple-hover)",
      },
      textColor: {
        "text-primary": "var(--color-text-primary)",
        "text-secondary": "var(--color-text-secondary)",
        "accent-purple": "var(--color-accent-purple)",
      },
      borderColor: {
        "bg-secondary": "var(--color-bg-secondary)",
        "accent-purple": "var(--color-accent-purple)",
        "accent-purple-hover": "var(--color-accent-purple-hover)",
      },
    },
  },
  plugins: [],
};

export default config;
