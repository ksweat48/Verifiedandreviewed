/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'Arial', 'sans-serif'],
        display: ['Montserrat', 'Arial', 'sans-serif'],
        monoMark: ['"Archivo Black"', 'Arial Black', 'sans-serif'],
        stamp: ['"Bebas Neue"', 'Impact', 'sans-serif'],
      },
      colors: {
        bottle: '#16241E',
        cedar: '#2C3F36',
        saffron: '#C45E16',
        straw: '#D4B56A',
        cream: '#F2EFE6',
        paper: '#FAF8F2',
        ink: {
          50: '#F7F5EE',
          100: '#E7E3D8',
          200: '#D3CEC0',
          300: '#B8B1A2',
          400: '#928B7D',
          500: '#746D61',
          600: '#5A554C',
          700: '#403D36',
          800: '#2C2A25',
          900: '#16241E',
          950: '#0C1511',
        },
        coral: {
          50: '#FDF3EA',
          100: '#F8E2D0',
          200: '#EFC2A1',
          300: '#E39C6B',
          400: '#D97A3D',
          500: '#C45E16',
          600: '#A94D12',
          700: '#873C0F',
          800: '#67300E',
          900: '#47220C',
        },
      },
      letterSpacing: {
        widest2: '0.2em',
        editorial: '0.06em',
      },
      maxWidth: {
        journal: '1520px',
      },
    },
  },
  plugins: [],
};
