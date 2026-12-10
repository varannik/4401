import type { Config } from 'tailwindcss';

// We want each package to be responsible for its own content.
const config: Omit<Config, 'content'> = {
  theme: {
    extend: {
      container: {
        center: true,
        padding: {
          DEFAULT: '2rem',
          xl: '1rem',
          '2xl': '0rem',
        },
      },
      backgroundImage: {
        'glow-conic':
          'conic-gradient(from 180deg at 50% 50%, #2a8af6 0deg, #a853ba 180deg, #e92a67 360deg)',
      },
      fontFamily: {
        sans: [
          'var(--font-poppins)',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
          'Apple Color Emoji',
          'Segoe UI Emoji',
          'Segoe UI Symbol',
        ],
      },
      colors: {
        rock: '#141414',
        earth: '#23280D',
        'off-white': '#EDEDED',
        serpentine: '#6E663F',
        olivine: '#8B9C46',
        canyon: '#DD7A3A',
        sand: '#B0A594',
        shale: '#57534A',
        calcite: '#E8D4C4',
      },
      keyframes: {
        'vertical-pulse': {
          '0%': { opacity: '0%', transform: 'translateY(-200%)' },
          '50%': { opacity: '100%', transform: 'translateY(0%)' },
          '100%': { opacity: '0%', transform: 'translateY(200%)' },
        },
        'slide-left': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        'scroll-prompt': 'vertical-pulse 4s ease infinite',
        'slide-left': 'slide-left 20s linear infinite',
      },
    },
  },
  plugins: [],
};
export default config;
