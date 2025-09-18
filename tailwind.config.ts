import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  darkMode: ['class'],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1rem',
        sm: '1rem',
        md: '2rem',
        lg: '2rem',
        xl: '2.5rem',
        '2xl': '3rem',
      },
    },
    extend: {
      colors: {
        gold: {
          300: 'var(--gold-300)',
          500: 'var(--gold-500)',
          600: 'var(--gold-600)',
        },
        ink: {
          800: 'var(--ink-800)',
          900: 'var(--ink-900)',
        },
        paper: {
          50: 'var(--paper-50)'
        }
      },
      boxShadow: {
        'gold-glow': '0 0 40px rgba(243,211,107,0.25), inset 0 0 30px rgba(230,193,77,0.15)'
      },
      fontFamily: {
        heading: ['var(--font-cormorant)'],
        body: ['var(--font-inter)'],
      },
      borderRadius: {
        '2xl': '1.25rem',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' }
        }
      },
      animation: {
        shimmer: 'shimmer 1.6s ease-out infinite'
      }
    },
  },
  plugins: [],
};

export default config; 