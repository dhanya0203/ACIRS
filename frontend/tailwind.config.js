/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'acris-dark': '#0a0a0f',
        'acris-card': '#111827',
        'acris-primary': '#3b82f6',
        'acris-success': '#10b981',
        'acris-warning': '#f59e0b',
        'acris-danger': '#ef4444',
        'acris-info': '#8b5cf6'
      },
      fontFamily: {
        'mono': ['Fira Code', 'monospace']
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite'
      },
      keyframes: {
        glow: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 }
        }
      }
    }
  },
  plugins: [],
}
