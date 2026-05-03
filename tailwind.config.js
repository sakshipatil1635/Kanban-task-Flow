/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0ea5a4',
          50: '#f0fdfd',
          100: '#ccfbf9',
          200: '#99f6f4',
          300: '#5eeceb',
          400: '#2dd9d9',
          500: '#0ea5a4',
          600: '#0d8a89',
          700: '#0f6e6d',
          800: '#115858',
          900: '#124949',
        },
        secondary: {
          DEFAULT: '#2563eb',
          500: '#2563eb',
          600: '#1d4ed8',
        },
        accent: {
          DEFAULT: '#f97316',
          500: '#f97316',
          600: '#ea6c0a',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Clash Display', 'Plus Jakarta Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'slide-in-left': 'slideInLeft 0.3s ease-out',
        'slide-in-top': 'slideInTop 0.3s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'pulse-slow': 'pulse 3s infinite',
        'shimmer': 'shimmer 2s infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInTop: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #0ea5a4 0%, #2563eb 50%, #f97316 100%)',
        'gradient-hero': 'linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0d5f5e 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(14,165,164,0.1), rgba(37,99,235,0.1))',
      },
      boxShadow: {
        'glow-teal': '0 0 20px rgba(14,165,164,0.4)',
        'glow-blue': '0 0 20px rgba(37,99,235,0.4)',
        'glow-orange': '0 0 20px rgba(249,115,22,0.4)',
        'card': '0 4px 20px rgba(0,0,0,0.08)',
        'card-hover': '0 8px 30px rgba(0,0,0,0.15)',
      }
    },
  },
  plugins: [],
}
