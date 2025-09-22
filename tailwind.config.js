/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(220 15% 95%)',
        accent: 'hsl(160 70% 50%)',
        primary: 'hsl(210 40% 40%)',
        surface: 'hsl(220 15% 100%)',
        'text-primary': 'hsl(220 15% 15%)',
        'text-secondary': 'hsl(220 15% 45%)',
        coral: {
          400: '#FF7F7F',
          500: '#FF6B6B',
          600: '#FF5252',
        },
        navy: {
          800: '#1E293B',
          900: '#0F172A',
        }
      },
      borderRadius: {
        'xs': '4px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 15%, 10%, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.2, 0, 0.2, 1)',
        'slide-up': 'slideUp 200ms cubic-bezier(0.2, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
