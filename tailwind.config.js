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
        obsidian: "#07080C",
        slateSurface: "#11151E",
        steelGrey: "#64748B",
        silverGrey: "#CBD5E1",
        pureWhite: "#F8FAFC",
        electricBlue: "#3B82F6",
        iceBlue: "#38BDF8",
        cobaltBlue: "#1D4ED8",
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        display: ["Syne", "Sora", "sans-serif"],
        grotesk: ["Space Grotesk", "Sora", "sans-serif"],
        sora: ["Sora", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
}
