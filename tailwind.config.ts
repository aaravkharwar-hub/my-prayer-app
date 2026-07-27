import type { Config } from 'tailwindcss';

/**
 * "Paper & ink" editorial theme. Colors are driven by CSS variables (defined in
 * app/globals.css) so a single `.dark` class on <html> flips the whole palette.
 * Each token is exposed with an alpha channel so utilities like `bg-ink/5` and
 * `border-line/70` work.
 */
const withVar = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: withVar('paper'),
        surface: withVar('surface'),
        ink: withVar('ink'),
        muted: withVar('muted'),
        line: withVar('line'),
        accent: withVar('accent'),
        'accent-soft': withVar('accent-soft'),
        danger: withVar('danger'),
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        devanagari: ['var(--font-devanagari)', 'var(--font-serif)', 'serif'],
      },
      maxWidth: {
        reading: '42rem',
      },
      boxShadow: {
        card: '0 1px 2px rgb(0 0 0 / 0.04), 0 8px 24px -12px rgb(0 0 0 / 0.12)',
      },
      transitionTimingFunction: {
        calm: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s var(--ease-calm, cubic-bezier(0.22,1,0.36,1)) both',
      },
    },
  },
  plugins: [],
};

export default config;
