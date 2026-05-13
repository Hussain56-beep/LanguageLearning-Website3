/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['attribute', 'data-theme'],   // enables dark: prefix when data-theme="dark" on <html>
  theme: {
    extend: {
      colors: {
        brand: {
          primary:   '#4361ee',
          secondary: '#3f37c9',
          third:     '#4895ef',
          fourth:    '#4cc9f0',
          accent:    '#f72585',
        },
        surface: {
          light: '#f8f9fa',
          card:  '#ffffff',
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        sm: '6px',
        md: '12px',
      },
    },
  },
  plugins: [],
}
