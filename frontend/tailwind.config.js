/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#050816",
        deep: "#0b1024",
        neonBlue: "#38bdf8",
        neonGreen: "#34d399",
        neonPurple: "#a78bfa",
      },
    },
  },
  plugins: [],
};
