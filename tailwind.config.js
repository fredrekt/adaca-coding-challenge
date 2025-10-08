/** @type {import('tailwindcss').Config} */
import { theme } from "./src/theme";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: theme.primary.color,
        secondary: theme.secondary.color,
        danger: theme.danger.color,
      },
    },
  },
  plugins: [],
};
