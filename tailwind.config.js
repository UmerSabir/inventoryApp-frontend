/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f0f10",
        surface: "#16181d",
        border: "#26272b",
        primary: "#5e6ad2"
      }
    }
  },
  plugins: []
};