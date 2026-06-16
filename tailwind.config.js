/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        carbon: {
          950: '#0a0a0a',
          900: '#121212',
          800: '#1a1a1a',
          700: '#242424',
          600: '#2e2e2e',
        },
        neon: {
          DEFAULT: '#39FF14',
          dim: '#2dd10f',
          muted: '#1a7a09',
        },
      },
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        display: ['Barlow Condensed', 'Impact', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
