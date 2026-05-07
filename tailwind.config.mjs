/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"PingFang SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          '"Liberation Mono"',
          '"Courier New"',
          'monospace',
        ],
      },
      colors: {
        ink: {
          50: '#f7f7f8',
          100: '#ececee',
          200: '#d6d6db',
          300: '#b2b2bb',
          400: '#878792',
          500: '#6b6b77',
          600: '#55555f',
          700: '#44444c',
          800: '#2b2b31',
          900: '#1a1a1f',
          950: '#111115',
        },
        accent: {
          DEFAULT: '#4f7cff',
          soft: '#eef2ff',
          ring: '#4f7cff',
          dark: '#3456d6',
        },
      },
      maxWidth: {
        content: '72rem',
      },
    },
  },
  plugins: [],
};
