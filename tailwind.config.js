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
          950: '#2A0508',
          900: '#42080E',
          800: '#5B0E14',
          700: '#72131B',
          600: '#8E1924',
        },
        kumkum: {
          DEFAULT: '#A3242C',
          dark: '#851A21',
          bright: '#C42B35',
        },
        ivory: {
          DEFAULT: '#FBF6EA',
          cream: '#F5EEDD',
          warm: '#FFFDF7',
          paper: '#F2E8D2',
        },
        gold: {
          900: '#5E4312',
          800: '#7A591A',
          700: '#946E22',
          600: '#B08530',
          500: '#C89E44',
          400: '#DBB96A',
          300: '#E8CE8E',
          200: '#F2E2B6',
          100: '#FAF2DA',
        },
        blush: {
          light: '#FDF0F2',
          DEFAULT: '#F7D9DF',
          soft: '#EDC2CA',
        },
      },
      fontFamily: {
        marathi: ['"Noto Serif Devanagari"', '"Tiro Devanagari Marathi"', 'serif'],
        marathiSans: ['"Noto Sans Devanagari"', '"Noto Serif Devanagari"', 'sans-serif'],
        calligraphy: ['"Amita"', '"Noto Serif Devanagari"', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(125deg, #6E4F15 0%, #B08530 25%, #E6C778 50%, #B08530 75%, #6E4F15 100%)',
        'maroon-royal': 'radial-gradient(circle at top center, #72131B 0%, #42080E 65%, #2A0508 100%)',
      },
      boxShadow: {
        card: '0 20px 50px -18px rgba(66, 8, 14, 0.22)',
        gold: '0 10px 30px -10px rgba(176, 133, 48, 0.45)',
        innerGold: 'inset 0 0 0 1px rgba(200, 158, 68, 0.35)',
      },
    },
  },
  plugins: [],
};
