/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0A1F33',
        blue: '#0E4A7A',
        teal: '#00C2A8',
        orange: '#FF6B35',
        'background-light': '#F8FAFC',
        border: '#E2E8F0',
        body: '#334155',
        muted: '#64748B',
        success: '#16A34A',
        warning: '#EAB308',
      },
      fontFamily: {
        heading: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'IBM Plex Mono', 'monospace'],
      },
      boxShadow: {
        card: '0 4px 24px rgba(10, 31, 51, 0.06)',
        soft: '0 12px 40px rgba(10, 31, 51, 0.10)',
      },
    },
  },
  plugins: [],
}
