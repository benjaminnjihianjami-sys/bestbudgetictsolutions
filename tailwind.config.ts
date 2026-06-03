import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.tsx", "./components/**/*.tsx", "./lib/**/*.ts", "./hooks/**/*.ts", "./store/**/*.ts"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#043ea8",
          dark: "#032d7a",
          light: "#0056d6",
          accent: "#e63312",
        },
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px rgba(4, 62, 168, 0.08)",
      },
    },
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
};

export default config;
