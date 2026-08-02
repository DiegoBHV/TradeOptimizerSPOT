/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0D0C',
        surface: '#121614',
        'surface-hover': '#171C19',
        border: '#232B27',
        'text-primary': '#EDEFEA',
        'text-secondary': '#8A948D',
        'text-tertiary': '#5B645E',
        accent: '#E8B34A',
        gain: '#34C495',
        loss: '#E2574F',
      },
      fontFamily: {
        sans: ['Sora', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
};
