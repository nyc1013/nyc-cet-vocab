/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF8F3',
        'paper-sink': '#F2EEE4',
        ink: '#1A1A1A',
        'ink-soft': '#595550',
        indigo: '#1F3A5F',
        'indigo-hover': '#2A4D7A',
        correct: '#2F6F4E',
        'correct-bg': '#E9F1EB',
        wrong: '#A23B32',
        'wrong-bg': '#F6EBE8',
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', 'Georgia', '"Songti SC"', 'serif'],
        sans: ['"Noto Sans SC"', 'system-ui', '"PingFang SC"', 'sans-serif'],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '14px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(26,26,26,.05), 0 6px 20px rgba(31,58,95,.06)',
        pop: '0 8px 30px rgba(31,58,95,.12)',
      },
    },
  },
  plugins: [],
}
