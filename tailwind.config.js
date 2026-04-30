/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        primary: {
          light: '#34d399', // Emerald
          DEFAULT: '#10b981',
          dark: '#059669',
        },
        secondary: {
          light: '#67e8f9', // Cyan
          DEFAULT: '#06b6d4',
          dark: '#0891b2',
        },
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
      }
    },
  },
  plugins: [],
}
