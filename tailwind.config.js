/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        coral: {
          50: '#FFF4F1',
          100: '#FFE6DF',
          200: '#FFCBBE',
          300: '#FFA890',
          400: '#FF7E5C',
          500: '#F96B45',
          600: '#E8532E',
          700: '#C43F20',
          800: '#9C331C',
          900: '#7D2D1B',
        },
        ink: {
          50: '#F7F6F4',
          100: '#EFEBE6',
          200: '#DFD8CE',
          300: '#C8BDAE',
          400: '#A99A85',
          500: '#8C7C66',
          600: '#6E6252',
          700: '#524A3F',
          800: '#332E28',
          900: '#1E1B17',
          950: '#12100D',
        },
        cream: '#FBFAF7',
      },
      letterSpacing: {
        widest2: '0.2em',
      },
    },
  },
  plugins: [],
};
