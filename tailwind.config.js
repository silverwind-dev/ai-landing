/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js}'],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#312922',
          gold: '#a8872a',
          beige: '#f1d3a4',
          purple: '#442c6d',
          orange: '#df871e',
        },
      },
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        museo: ['Museo Sans Cyrl', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
