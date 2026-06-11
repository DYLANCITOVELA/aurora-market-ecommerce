/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: "#FBF8F3",
          100: "#F4EEE2",
          200: "#E8DCC6",
          300: "#D8C5A3",
        },
        clay: {
          400: "#C98A6B",
          500: "#B5704F",
          600: "#9A5A3D",
        },
        teal: {
          600: "#2F5754",
          700: "#243F3D",
          800: "#1A2E2C",
        },
        ink: "#211E1B",
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "serif"],
        body: ["Helvetica Neue", "Arial", "sans-serif"],
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideInRight: {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" },
        },
        slideOutRight: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(100%)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.7s ease-out forwards",
        fadeIn: "fadeIn 0.5s ease-out forwards",
        slideInRight: "slideInRight 0.35s ease-out forwards",
        slideOutRight: "slideOutRight 0.3s ease-in forwards",
        scaleIn: "scaleIn 0.3s ease-out forwards",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
