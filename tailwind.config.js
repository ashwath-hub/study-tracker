/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        forest: {
          50: "#f0f7f0",
          100: "#dceddc",
          200: "#bbd9bb",
          300: "#8fbf8f",
          400: "#5f9e5f",
          500: "#3d7d3d",
          600: "#2d6030",
          700: "#254d28",
          800: "#1f3e21",
          900: "#1a331c",
          950: "#0d1f0e",
        },
        cream: {
          50: "#fdfaf5",
          100: "#faf4e8",
          200: "#f5e8d0",
          300: "#edd5a8",
          400: "#e3bc7a",
          500: "#d9a452",
        },
        stone: {
          850: "#1c1917",
          950: "#0c0a09",
        },
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease forwards",
        "slide-up": "slideUp 0.3s ease forwards",
        "pulse-ring": "pulseRing 2s ease infinite",
        "spin-slow": "spin 8s linear infinite",
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: "translateY(12px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        pulseRing: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(61, 125, 61, 0.3)" },
          "50%": { boxShadow: "0 0 0 12px rgba(61, 125, 61, 0)" },
        },
      },
    },
  },
  plugins: [],
};
