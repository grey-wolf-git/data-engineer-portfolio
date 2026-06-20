/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: '#030712', // Slate-950
          darker: '#020617', // Zinc-950 / Slate-950 blend
          card: 'rgba(15, 23, 42, 0.5)', // Slate-900 with alpha
          border: 'rgba(255, 255, 255, 0.08)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'neon-cyan': '0 0 20px rgba(34, 211, 238, 0.15)',
        'neon-purple': '0 0 20px rgba(168, 85, 247, 0.15)',
        'neon-emerald': '0 0 20px rgba(52, 211, 153, 0.15)',
        'neon-cyan-strong': '0 0 30px rgba(34, 211, 238, 0.35)',
        'neon-purple-strong': '0 0 30px rgba(168, 85, 247, 0.35)',
        'neon-emerald-strong': '0 0 30px rgba(52, 211, 153, 0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'float-medium': 'float 4s ease-in-out infinite',
        'data-stream': 'dataStream 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        dataStream: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        }
      }
    },
  },
  plugins: [],
}
