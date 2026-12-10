module.exports = {
  /** @type {import('tailwindcss').Config} */
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#b5cc3a',
          DEFAULT: '#8DB600',
          dark: '#6e8e00',
        },
        secondary: {
          light: '#F5F3EE',
          DEFAULT: '#E8E3D8',
          dark: '#CFC8B8',
        },
        dark: {
          DEFAULT: '#141210',
          light: '#1E1B16',
          muted: '#6B6860',
        },
        muted: '#7A7670',
        accent: '#D4820A',
        surface: '#FAFAF7',
        earth: '#8B6914',
      },
      fontFamily: {
        heading: ['DM Sans', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      borderRadius: {
        btn: '8px',
        card: '16px',
        xl2: '20px',
      },
      boxShadow: {
        'card': '0 2px 16px rgba(20,18,16,0.08)',
        'card-hover': '0 8px 40px rgba(20,18,16,0.14)',
        'green': '0 4px 20px rgba(141,182,0,0.3)',
        'green-lg': '0 8px 32px rgba(141,182,0,0.4)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-32px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        fadeIn: 'fadeIn 0.5s ease forwards',
        slideInLeft: 'slideInLeft 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        countUp: 'countUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
        shimmer: 'shimmer 2s linear infinite',
      },
    },
  },
  plugins: [],
};
