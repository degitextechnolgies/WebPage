/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: "rgba(255, 255, 255, 0.10)",
        input: "#E5E7EB",
        ring: "#3B82F6",
        primary: "#8B5CF6",
        secondary: "#A855F7",
        accent: "#3B82F6",
        muted: "#A7A4B8",
        background: "#070711",
        "secondary-bg": "#0D0B1B",
        "card-bg": "#151326",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
        mono: ["Manrope", "mono"],
      },
    },
  },
  plugins: [],
}
