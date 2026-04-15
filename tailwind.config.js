/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#1A1A1A',
        ivory: '#FAF5EE',
        gold: '#C8972E',
        burgundy: '#6B1D2A',
        sand: '#E8DDD0',
        'warm-slate': '#4A4A4A',
        forest: '#1B3D2F',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: { content: '1280px' },
      letterSpacing: { wide3: '0.03em' },
    },
  },
  plugins: [],
}


