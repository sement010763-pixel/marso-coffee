/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*/*.{js,ts,jsx,tsx}', './src/*.tsx'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        forest: {
          DEFAULT: '#1F3A2E',
          light: '#2E5544',
          mist: '#E7EDE7',
        },
        terracotta: '#D48C5E',
        terracottaSoft: '#F3E2D3',
        ink: '#1C1B1A',
        muted: '#6E6A63',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '24px',
        pill: '999px',
      },
      boxShadow: {
        soft: '0 18px 50px -18px rgba(31, 58, 46, 0.18)',
        lift: '0 28px 60px -20px rgba(31, 58, 46, 0.28)',
        glass: '0 8px 32px -8px rgba(31, 58, 46, 0.15)',
      },
    },
  },
  plugins: [],
};
