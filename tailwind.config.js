/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#e9c46a',
          soft: '#f3d68a',
          deep: '#b58633',
        },
        cream: '#fff4d6',
        rose: '#ff4b6e',
        bgdark: '#0a0407',
      },
      animation: {
        'floaty': 'floaty 6s ease-in-out infinite',
        'beat': 'beat 1.1s ease-in-out infinite',
        'fade-up': 'fadeUp 1.4s cubic-bezier(.2,.8,.2,1) 0.2s both',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0) rotate(-2deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
        },
        beat: {
          '0%, 100%': { transform: 'scale(1)' },
          '30%': { transform: 'scale(1.3)' },
          '60%': { transform: 'scale(0.95)' },
        },
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(24px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
