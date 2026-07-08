/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        secondary: "#F59E0B",
      },
      fontFamily: {
        itim: ["var(--font-itim)"],
        merriweather: ["var(--font-merriweather)"],
      },
    },
  },
  plugins: [],
};
