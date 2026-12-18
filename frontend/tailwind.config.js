/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#05060d',
          900: '#0c0e1a',
          850: '#0d1519',
          800: '#13192b',
          700: '#1e293b',
        },
        sun: {
          500: '#ff3c00',
          600: '#b12b00',
        },
        gold: {
          400: '#f3c652',
          500: '#f0ba34',
          600: '#c8a46b',
        },
        electric: {
          400: '#5ab4f2',
          500: '#2e9be6',
        },
      },
      fontFamily: {
        display: ['Syne', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
