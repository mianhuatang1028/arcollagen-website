/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FAF8F5',
          50: '#FDFCFA',
          100: '#FAF8F5',
          200: '#F2EFE9',
          300: '#E7E2D8',
        },
        ink: {
          DEFAULT: '#16202A',
          900: '#0F1720',
          800: '#1C2836',
          600: '#4A5868',
          400: '#7D8B99',
        },
        glacial: {
          DEFAULT: '#F5F9FC',
          50: '#F8FBFD',
          100: '#EDF5FA',
          200: '#DCEAF4',
        },
        optical: {
          mist: '#D9EAF5',
          sky: '#6EA8CE',
          deep: '#2B5B7E',
        },
        vitality: {
          orange: '#E87722',
          warm: '#F28B30',
        },
      },
      fontFamily: {
        sans: ['"PingFang SC"', '"Helvetica Neue"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'sans-serif'],
        serif: ['"New York"', 'Georgia', '"Songti SC"', '"STSong"', '"SimSun"', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      boxShadow: {
        editorial: '0 24px 64px -24px rgba(22, 32, 42, 0.10), 0 4px 16px -4px rgba(22, 32, 42, 0.04)',
        'glass-warm': '0 20px 54px -20px rgba(22, 32, 42, 0.09), inset 0 1px 0 0 rgba(255, 255, 255, 0.92)',
        'soft-float': '0 32px 80px -28px rgba(22, 32, 42, 0.14)',
      },
    },
  },
  plugins: [],
}
