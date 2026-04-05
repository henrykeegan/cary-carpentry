import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Matched exactly from the Cary C&B logo
        primary: '#4d5c6b',        // dark slate blue-grey (logo circle)
        accent: '#c4a86c',         // warm brass gold (CARY lettering)
        powder: '#9ab5c5',         // muted powder blue (Carpentry and Building arc)
        background: '#f5f2ee',     // warm off-white / stone
        'background-dark': '#edeae4',
        'text-main': '#2b2b2b',
        'text-muted': '#78776f',
        stone: {
          50: '#fafaf8',
          100: '#f5f2ee',
          200: '#edeae4',
          300: '#d6d2cb',
          400: '#b5b0a8',
          500: '#928e86',
          600: '#787470',
          700: '#635f5a',
          800: '#514d49',
          900: '#433f3c',
        },
        slate: {
          600: '#4d5c6b',
          700: '#3d4d5c',
          800: '#2e3d4c',
          900: '#1f2e3d',
        },
        gold: {
          300: '#dbc49e',
          400: '#c4a86c',
          500: '#aa8e55',
          600: '#8f7440',
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '5xl': ['3rem', { lineHeight: '1.1' }],
        '6xl': ['3.75rem', { lineHeight: '1.05' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '0.95' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      letterSpacing: {
        widest: '0.2em',
        'ultra-wide': '0.3em',
      },
    },
  },
  plugins: [],
}
export default config
