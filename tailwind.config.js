/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: '#f8f9fa',
        'surface-dim': '#d9dadb',
        'surface-bright': '#f8f9fa',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f3f4f5',
        'surface-container': '#edeeef',
        'surface-container-high': '#e7e8e9',
        'surface-container-highest': '#e1e3e4',
        'on-surface': '#191c1d',
        'on-surface-variant': '#44474d',
        'inverse-surface': '#2e3132',
        'inverse-on-surface': '#f0f1f2',
        outline: '#75777e',
        'outline-variant': '#c5c6ce',
        'surface-tint': '#4f5f7b',
        primary: '#1A2B44',
        'on-primary': '#ffffff',
        'primary-container': '#1a2b44',
        'on-primary-container': '#8292b0',
        'inverse-primary': '#b6c7e7',
        secondary: '#FF6B00',
        'on-secondary': '#ffffff',
        'secondary-container': '#fe6b00',
        'on-secondary-container': '#572000',
        tertiary: '#10171c',
        'on-tertiary': '#ffffff',
        'tertiary-container': '#252b31',
        'on-tertiary-container': '#8c9299',
        error: '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',
        background: '#f8f9fa',
        'on-background': '#191c1d',
        'surface-variant': '#e1e3e4',
        slate: '#64748B',
      },
      fontFamily: {
        sans: ['Pretendard', 'Hanken Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '0.125rem',
        DEFAULT: '0.25rem', // 4px
        md: '0.375rem',
        lg: '0.5rem', // 8px
        xl: '0.75rem',
        full: '9999px',
      },
      boxShadow: {
        soft: '0px 4px 12px rgba(26, 43, 68, 0.05)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '48px',
        'container-max': '1280px',
        'gutter': '24px',
      }
    },
  },
  plugins: [],
}
