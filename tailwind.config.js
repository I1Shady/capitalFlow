
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#E83E70",
          light: "#F5A0B6",
          dark: "#B92550",
        },
        surface: {
          DEFAULT: "#F4E9DE",
          card: "#F8EEE5",
          dark: "#242321",
        },
        income: "#315D42",
        expense: "#B83249",
        muted: "#827A74",
      },
    },
  },
  plugins: [],
};
