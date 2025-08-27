/** @type {import('tailwindcss').Config} */
const colors = require("tailwindcss/colors");

export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    "./node_modules/vue-tailwind-datepicker/dist/**/*.js",
    "./formkit.config.js",
  ],
  theme: {
    extend: {
      backgroundImage: {
        image: "url('/img/background-img.jpg')",
      },
      colors: {
        "vtd-primary": colors.sky, // Light mode Datepicker color
      },
    },
  },
  plugins: [],
};
