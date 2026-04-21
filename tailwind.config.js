/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        teal: {
          50:  '#EDF6F8',
          100: '#C8E9EE',
          200: '#90D2DC',
          300: '#58BBCA',
          400: '#27A4B7',
          500: '#1B8799',
          600: '#146B7A',
          700: '#0E4F5A',
          800: '#083440',
          900: '#051E27',
          950: '#031218',
        },
        gold: {
          50:  '#FDF8EC',
          100: '#F8EDCC',
          200: '#F0D899',
          300: '#E8C366',
          400: '#D9A83A',
          500: '#C8A24A',
          600: '#A8832D',
          700: '#806220',
          800: '#584215',
          900: '#30220A',
        },
        cream: {
          DEFAULT: '#FAFAF7',
          warm:    '#F4F0E6',
          subtle:  '#EDE8D8',
        },
      },
      fontFamily: {
        serif: ['Cormorant', 'Georgia', 'serif'],
        sans:  ['Montserrat', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['clamp(2.8rem, 6vw, 5rem)',   { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(2rem,  4vw, 3.5rem)',   { lineHeight: '1.1',  letterSpacing: '-0.015em' }],
        'display-sm': ['clamp(1.5rem, 3vw, 2.5rem)',  { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      boxShadow: {
        'card':   '0 2px 20px rgba(5, 30, 39, 0.06)',
        'card-lg':'0 8px 40px rgba(5, 30, 39, 0.10)',
        'gold':   '0 4px 20px rgba(200, 162, 74, 0.25)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: 0, transform: 'translateY(28px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
