/** Colors are CSS variables (see src/index.css) - change them there to re-theme the whole site. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: 'rgb(var(--brand) / <alpha-value>)', dark: 'rgb(var(--brand-dark) / <alpha-value>)', light: 'rgb(var(--brand-light) / <alpha-value>)', soft: 'rgb(var(--brand-soft) / <alpha-value>)' },
        ink: '#1b1033'
      },
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 8px 30px -12px rgba(84,37,168,.25)' }
    }
  },
  plugins: []
}
