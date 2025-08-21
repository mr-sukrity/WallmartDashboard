/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'walmart-blue': '#0071CE',
        'walmart-blue-dark': '#004C91',
        'walmart-yellow': '#FFC220',
        'walmart-yellow-dark': '#CC9900',
      },
      animation: {
        'spin': 'spin 1s linear infinite',
      }
    },
  },
  plugins: [],
};