import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors from the visual identity
        brand: {
          purple: "#6527BE",      // أساسي - بنفسجي
          "purple-light": "#9681EB", // بنفسجي فاتح
          cyan: "#45CFDD",        // سماوي
          "cyan-light": "#A7EDE7", // سماوي فاتح
          white: "#FFFFFF",
          dark: "#0D0D0D",
        },
        // Semantic colors
        primary: {
          DEFAULT: "#6527BE",
          50: "#F5F0FF",
          100: "#EDE4FF",
          200: "#DDC9FF",
          300: "#C4A7FF",
          400: "#A78BFA",
          500: "#9681EB",
          600: "#7C5CBF",
          700: "#6527BE",
          800: "#4C1D95",
          900: "#3B0F6E",
        },
        accent: {
          DEFAULT: "#45CFDD",
          50: "#E6FCFE",
          100: "#C7F7FB",
          200: "#A7EDE7",
          300: "#7EE6E8",
          400: "#45CFDD",
          500: "#2BB8C7",
          600: "#1F99A8",
          700: "#1A7A87",
          800: "#155E68",
          900: "#0F4249",
        },
      },
      fontFamily: {
        sans: ["var(--font-tajawal)", "system-ui", "sans-serif"],
        display: ["var(--font-tajawal)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #6527BE 0%, #9681EB 50%, #45CFDD 100%)",
        "purple-gradient": "linear-gradient(180deg, #6527BE 0%, #7C5CBF 100%)",
        "hero-gradient": "linear-gradient(135deg, #6527BE 0%, #9681EB 100%)",
        "soft-lavender": "linear-gradient(180deg, #F5F0FF 0%, #FFFFFF 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "fade-up": "fadeUp 0.6s ease-out",
        "slide-in": "slideIn 0.4s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideIn: {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
