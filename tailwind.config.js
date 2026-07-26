/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#D4AF37',
          bright: '#F4D35E',
          dark: '#B8860B',
        },
        dark: {
          bg: '#050505',
          secondary: '#0A0A0A',
          card: '#111111',
          border: '#151515',
        },
        light: {
          bg: '#FFFFFF',
          secondary: '#F7F7F7',
          card: '#FFFFFF',
          border: '#E8E8E8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Space Grotesk', 'sans-serif'],
        alt: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
