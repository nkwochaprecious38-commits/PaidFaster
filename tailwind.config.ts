import type { Config } from "tailwindcss";
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#111b2a", 800: "#18243a", 700: "#1f2d46" },
        indigo: { DEFAULT: "#3938dd", 600: "#2f2ec4", 400: "#6e6df0", 100: "#d7d7ef", 50: "#f5f5fd" },
        mint: "#12b886",
      },
      fontFamily: { sans: ["'Outfit Variable'", "Outfit", "system-ui", "sans-serif"] },
      borderRadius: { pill: "999px" },
      boxShadow: { card: "0 1px 2px rgba(17,27,42,.04), 0 8px 30px rgba(57,56,221,.07)" },
    },
  },
  plugins: [],
} satisfies Config;
