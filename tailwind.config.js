/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#080B10',
          surface: '#0D1117',
          card: '#11161D',
          cardHover: '#161D27',
          cardActive: '#1B2430',
          border: '#1E2837',
          borderLight: '#2A374A',
          muted: '#64748B',
          text: '#F1F5F9',
        },
        sif: {
          red: '#EF4444',
          redGlow: 'rgba(239, 68, 68, 0.18)',
          amber: '#F59E0B',
          amberGlow: 'rgba(245, 158, 11, 0.18)',
          green: '#10B981',
          greenGlow: 'rgba(16, 185, 129, 0.18)',
          blue: '#3B82F6',
          blueGlow: 'rgba(59, 130, 246, 0.18)',
          purple: '#8B5CF6',
          purpleGlow: 'rgba(139, 92, 246, 0.18)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(0, 0, 0, 0.5)',
        'glow-red': '0 0 15px rgba(239, 68, 68, 0.25)',
        'glow-blue': '0 0 15px rgba(59, 130, 246, 0.25)',
        'glow-purple': '0 0 15px rgba(139, 92, 246, 0.25)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-100% 0' },
          '100%': { backgroundPosition: '250% 0' },
        }
      },
      animation: {
        'shimmer': 'shimmer 2s infinite linear',
      }
    },
  },
  plugins: [],
}
