/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Lexend Zetta', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Nova paleta de cores
        verde: {
          DEFAULT: '#0B624D',
          light: '#0d7a5f',
          dark: '#094d3d',
        },
        laranja: {
          DEFAULT: '#FA5309',
          light: '#fb7339',
          dark: '#c94207',
        },
        azul: {
          DEFAULT: '#BEF9F6',
          light: '#d4fbf9',
          dark: '#9ff3ef',
        },
        amarelo: {
          DEFAULT: '#FCA90B',
          light: '#fdb939',
          dark: '#ca8709',
        },
        bege: {
          DEFAULT: '#F6F1E4',
          light: '#faf7ed',
          dark: '#ebe3cd',
        },
      },
    },
  },
  plugins: [],
}
