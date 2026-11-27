/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        happy: {
          bg: '#FFFDF4',
          pastel: '#FDE08B',
          soft: '#FEF3C7',
          accent: '#F59E0B',
          dark: '#D97706',
          text: '#4A3519',
          muted: '#7C623B',
          border: '#F7E3A3',
        },
        // Giữ alias tương thích màu vàng ấm Happy
        kitty: {
          bg: '#FFFDF4',
          pastel: '#FDE08B',
          soft: '#FEF3C7',
          accent: '#F59E0B',
          dark: '#D97706',
          text: '#4A3519',
          muted: '#7C623B',
          border: '#F7E3A3',
        },
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Quicksand"', '"Be Vietnam Pro"', 'sans-serif'],
      },
      boxShadow: {
        happy: '0 8px 30px -4px rgba(245, 158, 11, 0.14)',
        'happy-lg': '0 14px 40px -6px rgba(245, 158, 11, 0.20)',
        'happy-sm': '0 4px 14px -2px rgba(245, 158, 11, 0.12)',
        kitty: '0 8px 30px -4px rgba(245, 158, 11, 0.14)',
        'kitty-lg': '0 14px 40px -6px rgba(245, 158, 11, 0.20)',
        'kitty-sm': '0 4px 14px -2px rgba(245, 158, 11, 0.12)',
      },
    },
  },
  plugins: [],
};
