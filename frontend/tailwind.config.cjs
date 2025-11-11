/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: '#d4af37',
          goldLight: '#f5d76e',
          goldDark: '#b38e1d',
          yellow: '#f59e0b',
          black: '#0b0b0c',
          charcoal: '#111827',
        },
      },
      boxShadow: {
        premium: '0 10px 30px -10px rgba(212, 175, 55, 0.3)',
      },
      borderRadius: {
        xl2: '1rem',
      },
    },
  },
  plugins: [],
}


