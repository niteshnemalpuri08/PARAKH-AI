/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#090d1a',
          900: '#0f172a',
          800: '#162038',
          700: '#1e293b',
        },
        accent: {
          purple: '#7c3aed',
          blue: '#3b82f6',
        },
      },
    },
  },
  plugins: [],
}
