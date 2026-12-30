/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Apple semantic colours, driven by CSS variables so dark mode swaps them
        tint: 'rgb(var(--tint) / <alpha-value>)',
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        surface2: 'rgb(var(--surface2) / <alpha-value>)',
        ink: 'rgb(var(--label) / <alpha-value>)',
        sys: {
          green: 'rgb(var(--green) / <alpha-value>)',
          red: 'rgb(var(--red) / <alpha-value>)',
          yellow: 'rgb(var(--yellow) / <alpha-value>)',
          blue: 'rgb(var(--blue) / <alpha-value>)',
        },
        // legacy aliases kept so existing class names still resolve
        brand: {
          orange: 'rgb(var(--tint) / <alpha-value>)',
          purple: 'rgb(var(--tint) / <alpha-value>)',
          yellow: 'rgb(var(--yellow) / <alpha-value>)',
          navy: 'rgb(var(--label) / <alpha-value>)',
          cream: 'rgb(var(--bg) / <alpha-value>)',
          green: 'rgb(var(--green) / <alpha-value>)',
          red: 'rgb(var(--red) / <alpha-value>)',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"SF Pro Display"', 'system-ui', '"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['"SF Mono"', 'ui-monospace', 'Menlo', 'monospace'],
      },
      fontSize: {
        caption2: ['11px', '13px'],
        caption: ['12px', '16px'],
        footnote: ['13px', '18px'],
        subhead: ['15px', '20px'],
        callout: ['16px', '21px'],
        body: ['17px', '22px'],
        headline: ['17px', '22px'],
        title3: ['20px', '25px'],
        title2: ['22px', '28px'],
        title1: ['28px', '34px'],
        large: ['34px', '41px'],
      },
      boxShadow: { soft: 'none', glow: 'none' },
      keyframes: {
        pop: { '0%': { transform: 'scale(0.97)', opacity: 0 }, '100%': { transform: 'scale(1)', opacity: 1 } },
        slideUp: { '0%': { transform: 'translateY(8px)', opacity: 0 }, '100%': { transform: 'translateY(0)', opacity: 1 } },
        pulseRing: { '0%': { transform: 'scale(1)', opacity: 0.8 }, '100%': { transform: 'scale(1.6)', opacity: 0 } },
      },
      animation: { pop: 'pop 0.2s ease-out', slideUp: 'slideUp 0.25s ease-out', pulseRing: 'pulseRing 0.8s ease-out' },
    },
  },
  plugins: [],
}
