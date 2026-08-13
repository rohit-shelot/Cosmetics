/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF8F1',
        paper: '#FFFEFB',
        ink: '#211B12',
        gold: {
          50: '#FBF4E4',
          100: '#F3E4BC',
          200: '#E7CE8A',
          300: '#D9BD7A',
          400: '#C7A353',
          500: '#A9812E',
          600: '#8C6A24',
          700: '#6E521B',
        },
        rose: {
          500: '#A23B41',
          600: '#832E33',
        },
        sage: {
          500: '#7C8F63',
          600: '#63704E',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Jost"', 'sans-serif'],
      },
      backgroundImage: {
        'gold-line': 'linear-gradient(90deg, transparent, #C7A353, transparent)',
      },
      boxShadow: {
        gold: '0 20px 60px -20px rgba(169, 129, 46, 0.45)',
      },
    },
  },
  plugins: [],
}
