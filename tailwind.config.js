/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dbs-red': '#EB0A1E',
        'dbs-red-dark': '#C00818',
        'dbs-red-light': '#FF1F33',
        'ocbc-red': '#ED1C24',
        'ocbc-red-dark': '#C81119',
        'ocbc-red-light': '#FF3339',
        'banking-navy': '#0A2540',
        'banking-navy-light': '#1A3A5C',
        'banking-gold': '#D4AF37',
        'banking-gold-light': '#E8C76B',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
      spacing: {
        'xs': '0.25rem',
        'sm': '0.5rem',
        'md': '1rem',
        'lg': '1.5rem',
        'xl': '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
        '4xl': '6rem',
      },
      boxShadow: {
        'sm': '0 1px 2px rgba(0, 0, 0, 0.05)',
        'md': '0 4px 12px rgba(0, 0, 0, 0.08)',
        'lg': '0 12px 24px rgba(0, 0, 0, 0.12)',
        'xl': '0 20px 40px rgba(0, 0, 0, 0.15)',
        '2xl': '0 30px 60px rgba(0, 0, 0, 0.2)',
      },
      borderRadius: {
        'sm': '0.25rem',
        'md': '0.5rem',
        'lg': '1rem',
        'xl': '1.5rem',
        '2xl': '2rem',
      },
    },
  },
  plugins: [],
}