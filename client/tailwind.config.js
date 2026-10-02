/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wl: {
          primary: '#075E54', // Primary Emerald
          dark: '#043F39', // Dark Emerald
          secondary: '#0D806F', // Secondary Emerald
          light: '#E8F5F1', // Light Green
          bg: '#F8FAF9', // Main Background
          footer: '#071014', // Footer / Dark Background
          gold: '#F5B301', // Gold Accent
        },
        brand: {
          // Signature Luxury Emerald & Gold
          emerald: '#075E54',
          'emerald-dark': '#043F39',
          'emerald-light': '#E8F5F1',
          'emerald-secondary': '#0D806F',
          gold: '#F5B301',
          'gold-hover': '#DF9F00',
          'gold-light': '#FFF8E7',
          'gold-muted': '#D8C49D',
          // Theme scale
          50: '#E8F5F1',
          100: '#D1ECE4',
          200: '#A3D9C9',
          300: '#75C5AE',
          400: '#47B293',
          500: '#0D806F',
          600: '#075E54',
          700: '#043F39',
          800: '#032C28',
          900: '#071014',
        },
        surface: {
          DEFAULT: '#F8FAF9', // Warm neutral WanderLust background
          card: '#FFFFFF',
          dark: '#071014',
          admin: '#F8FAF9',
          adminCard: '#FFFFFF',
          adminBorder: '#E2E8F0',
          adminDark: '#071014',
          adminDarkCard: '#0D1B20',
          adminDarkBorder: '#1A2C34',
        },
        content: {
          primary: '#071014',
          secondary: '#4A5568',
          muted: '#718096',
        },
        borderLight: '#E2E8F0',
        ratingGold: '#F5B301',
        dangerRed: '#E05252',
        successGreen: '#075E54',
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
