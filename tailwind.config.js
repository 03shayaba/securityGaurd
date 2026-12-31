/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          green: 'rgb(var(--rgb-primary-green) / <alpha-value>)',
          forest: 'rgb(var(--rgb-dark-forest) / <alpha-value>)',
          secondary: 'rgb(var(--rgb-secondary-green) / <alpha-value>)',
          red: 'rgb(var(--rgb-accent-red) / <alpha-value>)',
          'red-dark': 'rgb(var(--rgb-accent-red-dark) / <alpha-value>)',
        },
        ivory: 'rgb(var(--rgb-warm-ivory) / <alpha-value>)',
        sage: 'rgb(var(--rgb-soft-sage) / <alpha-value>)',
        charcoal: 'rgb(var(--rgb-charcoal) / <alpha-value>)',
        muted: 'rgb(var(--rgb-muted-text) / <alpha-value>)',
        line: 'rgb(var(--rgb-border) / <alpha-value>)',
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
