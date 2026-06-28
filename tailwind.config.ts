import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: "#65101b",
          deep: "#3a080f",
          glow: "#8b1727",
        },
        gold: {
          DEFAULT: "#d7a84a",
          soft: "#f1d28a",
          dark: "#9c6716",
        },
        ivory: "#fff7e8",
        cream: "#f8eddb",
        charcoal: "#211817",
        muted: "#71635d",
        leaf: "#159447",
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        body: ["Segoe UI", "Arial", "sans-serif"],
      },
      boxShadow: {
        premium: "0 18px 44px rgba(61, 22, 12, 0.14)",
        glow: "0 22px 52px rgba(119, 25, 33, 0.18), 0 0 0 1px rgba(215, 168, 74, 0.25)",
      },
      backgroundImage: {
        "dark-luxury": "radial-gradient(circle at 78% 30%, rgba(215,168,74,0.12), transparent 32%), linear-gradient(135deg, #090b0b, #17110e)",
        "maroon-banner": "radial-gradient(circle at 8% 50%, rgba(215,168,74,0.2), transparent 18%), radial-gradient(circle at 94% 50%, rgba(215,168,74,0.18), transparent 20%), linear-gradient(90deg, #5a1018, #8a1725 48%, #4b0f17)",
      },
    },
  },
  plugins: [],
};

export default config;
