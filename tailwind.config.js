/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Montserrat"', 'system-ui', 'sans-serif'],
        serif: ['"Montserrat"', 'system-ui', 'sans-serif'],
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        monogram: ['"Archivo Black"', 'Arial Black', 'sans-serif'],
      },
      colors: {
        coral: {
          50: '#FAEDE4',
          100: '#F4D8C4',
          200: '#E8B38A',
          300: '#DB8A50',
          400: '#CE6F2D',
          500: '#C45E16',
          600: '#A84D11',
          700: '#893D0E',
          800: '#6B2F0A',
          900: '#4C2207',
        },
        ink: {
          50: '#F2EFE6',
          100: '#E6E2D8',
          200: '#CECFC2',
          300: '#B0B9B0',
          400: '#87978C',
          500: '#6B7B70',
          600: '#53645A',
          700: '#405148',
          800: '#2C3F36',
          900: '#16241E',
          950: '#0D1712',
        },
        cream: '#F2EFE6',
        cedar: '#2C3F36',
        gold: '#D4B56A',
      },
      letterSpacing: {
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
};
