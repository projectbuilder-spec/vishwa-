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
        ivory: "#FAF7F1",
        cream: "#F2ECE0",
        beige: "#E2D5BE",
        champagne: "#C6A463",
        "champagne-light": "#E2CB98",
        "champagne-dark": "#967638",
        charcoal: "#141210",
        obsidian: "#0D0C0A",
        "charcoal-soft": "#24201C",
        "warm-gray": "#685E52",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 30px 80px -24px rgba(13, 12, 10, 0.28)",
        "luxury-dark": "0 35px 90px -25px rgba(0, 0, 0, 0.65)",
        gold: "0 14px 40px -12px rgba(198, 164, 99, 0.42)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
        "scroll-pulse": {
          "0%": { transform: "scaleY(0)", transformOrigin: "top", opacity: "0" },
          "40%": { transform: "scaleY(1)", transformOrigin: "top", opacity: "1" },
          "60%": { transform: "scaleY(1)", transformOrigin: "bottom", opacity: "1" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        marquee: "marquee 42s linear infinite",
        "marquee-reverse": "marquee-reverse 48s linear infinite",
        "scroll-pulse": "scroll-pulse 2.4s cubic-bezier(0.76, 0, 0.24, 1) infinite",
        shimmer: "shimmer 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
