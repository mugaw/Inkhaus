/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#faf8f5",
          100: "#f2ede4",
          200: "#e4d8c7",
          300: "#d0bc9e",
          400: "#b89873",
          500: "#a07d55",
          600: "#8a6749",
          700: "#71523d",
          800: "#5e4435",
          900: "#4f3a2f",
          950: "#2a1e18",
        },
        parchment: "#f8f3ec",
        obsidian: "#0d0b08",
        gold: "#c9a84c",
        "gold-light": "#e8c97a",
        crimson: "#8b1a1a",
        "forest-ink": "#1a3a2a",
        slate: "#4a5568",
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'Cormorant Garamond'", "Georgia", "serif"],
        mono: ["'Courier Prime'", "Courier", "monospace"],
        accent: ["'IM Fell English'", "Georgia", "serif"],
      },
      animation: {
        heartbeat: "heartbeat 1.2s ease-in-out infinite",
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 1s ease-out forwards",
        shimmer: "shimmer 2s linear infinite",
        float: "float 6s ease-in-out infinite",
        "ink-drip": "inkDrip 3s ease-in-out infinite",
        "pen-write": "penWrite 2s ease-out forwards",
        "page-turn": "pageTurn 0.6s ease-in-out",
      },
      keyframes: {
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "14%": { transform: "scale(1.3)" },
          "28%": { transform: "scale(1)" },
          "42%": { transform: "scale(1.2)" },
          "70%": { transform: "scale(1)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        inkDrip: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
        penWrite: {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        pageTurn: {
          "0%": { transform: "rotateY(0deg)" },
          "100%": { transform: "rotateY(-180deg)" },
        },
      },
      backgroundImage: {
        "paper-texture":
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3E%3Cpath fill='%23b89873' fill-opacity='0.08' d='M1 3h1v1H1V3zm2-2h1v1H3V1z'%3E%3C/path%3E%3C/svg%3E\")",
        "gold-gradient": "linear-gradient(135deg, #c9a84c 0%, #e8c97a 50%, #c9a84c 100%)",
        "ink-gradient": "linear-gradient(180deg, #0d0b08 0%, #2a1e18 100%)",
        "parchment-gradient": "linear-gradient(135deg, #faf8f5 0%, #f2ede4 50%, #e4d8c7 100%)",
      },
      boxShadow: {
        "ink-glow": "0 0 30px rgba(201,168,76,0.3), 0 0 60px rgba(201,168,76,0.1)",
        "paper-lift": "0 20px 60px rgba(13,11,8,0.15), 0 8px 20px rgba(13,11,8,0.08)",
        "brand-card": "0 4px 20px rgba(13,11,8,0.12), inset 0 1px 0 rgba(255,255,255,0.1)",
      },
      spacing: {
        18: "4.5rem",
        88: "22rem",
        112: "28rem",
        128: "32rem",
      },
    },
  },
  plugins: [],
};
