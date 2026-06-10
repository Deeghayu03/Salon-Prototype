/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FEFCF8',
          100: '#FAF7F2',
          200: '#F5EFE6',
          300: '#EDE0D0',
        },
        gold: {
          300: '#E8C97A',
          400: '#D4A843',
          500: '#B8860B',
          600: '#9A6F0A',
        },
        rose: {
          gold: '#C9956C',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
