import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF7F2",
        ink: "#1A1A1A",
        gold: "#C08A3E",
        stone2: "#2E2A26",
        forest: "#1E7A4C",
        brick: "#C0392B",
        night: "#121110",
        night2: "#1E1B18",
        parchment: "#F5F0E8",
        taupe: "#A8A29E",
        goldlight: "#D9A45B",
      },
      fontFamily: {
        serif: ["Fraunces", "Playfair Display", "serif"],
        sans: ["Manrope", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
