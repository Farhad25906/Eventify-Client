/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2463ea',
          dark: '#1a4fc7',
        },
        secondary: '#8338ec',
        accent: '#ff006e',
      },
      fontFamily: {
        milonga: ["Milonga", "serif"],
      }
    },
  },
  plugins: [require('daisyui'),],
  daisyui: {
    themes: ["light"],
  },
}

