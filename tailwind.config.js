/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { colors: { accent: '#ff6400', ink: '#141414', paper: '#faf9f7' }, fontFamily: { sans: ['Inter', 'Arial', 'sans-serif'] } } },
  plugins: [],
}
