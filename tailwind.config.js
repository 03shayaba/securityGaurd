/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          green: 'var(--color-primary-green)',
          forest: 'var(--color-dark-forest)',
          secondary: 'var(--color-secondary-green)',
          red: 'var(--color-accent-red)',
          'red-dark': 'var(--color-accent-red-dark)',
        },
        ivory: 'var(--color-warm-ivory)',
        sage: 'var(--color-soft-sage)',
        charcoal: 'var(--color-charcoal)',
        muted: 'var(--color-muted-text)',
        line: 'var(--color-border)',
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1320px',
      },
      borderRadius: {
        card: '12px',
        panel: '16px',
      },
      boxShadow: {
        subtle: '0 4px 24px -8px rgba(6, 43, 25, 0.08)',
        elevated: '0 12px 40px -12px rgba(6, 43, 25, 0.14)',
      },
    },
  },
  plugins: [],
};
