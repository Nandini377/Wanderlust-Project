/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Signature Luxury Warm Gold
          gold: '#C5A059',
          'gold-hover': '#B38E46',
          'gold-light': '#FBF6EB',
          'gold-muted': '#D8C49D',
          // Interactive Royal Purple
          50: '#F7F5FF',
          100: '#F3EFFF',
          200: '#E2D9FF',
          300: '#C4B3FF',
          400: '#9B82FF',
          500: '#7048FF',
          600: '#5B2EFF',
          700: '#4820D9',
          800: '#3516A6',
          900: '#230E73',
        },
        surface: {
          DEFAULT: '#FAFAF9', // Warm neutral background
          card: '#FFFFFF',
          dark: '#12111E',
          admin: '#0F0E17',
          adminCard: '#181628',
          adminBorder: '#27243E',
        },
        content: {
          primary: '#1C1917', // Deep charcoal / warm stone for high contrast
          secondary: '#57534E', // Muted warm stone
          muted: '#78716C',
        },
        borderLight: '#E7E5E4',
        ratingGold: '#F4B400',
        dangerRed: '#E05252',
        successGreen: '#18A873',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 2px 12px rgba(28, 25, 23, 0.06)',
        elevated: '0 8px 24px rgba(28, 25, 23, 0.10)',
        modal: '0 20px 48px rgba(28, 25, 23, 0.18)',
        cardHover: '0 10px 24px rgba(197, 160, 89, 0.18)',
      },
      borderRadius: {
        card: '16px',
        container: '18px',
        btn: '10px',
        input: '10px',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        heartPop: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.25)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.2s ease-out forwards',
        heartPop: 'heartPop 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      },
    },
  },
  plugins: [],
}
