/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          950: '#260408',
          900: '#3D080E',
          800: '#540E15',
          700: '#6B141D',
          600: '#821C26',
        },
        kumkum: {
          DEFAULT: '#8E1F27',
          dark: '#73161D',
          bright: '#A82933',
        },
        ivory: {
          DEFAULT: '#FAF5E8',
          cream: '#F3EAD7',
          warm: '#FFFDF8',
          paper: '#EFE4CE',
        },
        gold: {
          900: '#5A4113',
          800: '#75561C',
          700: '#8E6B27',
          600: '#A88236',
          500: '#B89347',
          400: '#CEAE68',
          300: '#DEC58B',
          200: '#EDE0BA',
          100: '#F7F0DC',
        },
        blush: {
          light: '#F8ECEE',
          DEFAULT: '#EED7DA',
          soft: '#DFC2C7',
        },
      },
      fontFamily: {
        marathi: ['"Noto Serif Devanagari"', '"Tiro Devanagari Marathi"', 'serif'],
        marathiSans: ['"Noto Sans Devanagari"', '"Noto Serif Devanagari"', 'sans-serif'],
        calligraphy: ['"Amita"', '"Noto Serif Devanagari"', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(125deg, #75561C 0%, #A88236 28%, #DEC58B 52%, #A88236 76%, #75561C 100%)',
        'maroon-royal': 'radial-gradient(circle at 50% 15%, #6B141D 0%, #440910 60%, #260408 100%)',
      },
      boxShadow: {
        card: '0 2px 6px rgba(38, 4, 8, 0.05), 0 18px 42px -18px rgba(38, 4, 8, 0.2)',
        gold: '0 8px 24px -10px rgba(142, 107, 39, 0.38)',
        innerGold: 'inset 0 0 0 1px rgba(184, 147, 71, 0.32)',
      },
    },
  },
  plugins: [],
};
