// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0a0a0a',
        'accent-orange': '#ff4500',
        'dark-orange': '#b33000', // A darker, rich orange for the border
      },
      fontFamily: {
        sans: ['Syne', 'sans-serif'],
      },
    },
  },
  plugins: [],
}