/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        carbon: {
          900: '#0f172a',
          800: '#111827',
          700: '#1f2937',
        },
        neon: '#60A5FA',
      },
      fontFamily: {
        body: ['Inter', 'sans-serif'],
        display: ['Barlow Condensed', 'Impact', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
