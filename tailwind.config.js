/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary — trust, calm
        blue: {
          50:  '#eef6ff',
          100: '#d9ebff',
          200: '#bcdcff',
          300: '#8ec6ff',
          400: '#59a4ff',
          500: '#3381fb',
          600: '#1e62f0',
          700: '#174ddc',
          800: '#1941b2',
          900: '#1a3b8c',
        },
        // Accent — warm rose
        rose: {
          50:  '#fff1f3',
          100: '#ffe3e8',
          200: '#ffcbd6',
          300: '#ffa1b5',
          400: '#ff6d8e',
          500: '#fc3d6b',
          600: '#e91b53',
          700: '#c50f44',
          800: '#a51041',
          900: '#8c123d',
        },
        // Highlight — playful pink
        pink: {
          50:  '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(30, 98, 240, 0.15)',
        glow: '0 0 40px rgba(252, 61, 107, 0.25)',
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(135deg, #eef6ff 0%, #fff1f3 50%, #fdf2f8 100%)',
        'cta-gradient':
          'linear-gradient(135deg, #1e62f0 0%, #fc3d6b 100%)',
      },
    },
  },
  plugins: [],
};