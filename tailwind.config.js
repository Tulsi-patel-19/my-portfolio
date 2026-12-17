/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // dark-mode is handled via data-theme attribute + CSS variables, not Tailwind's class strategy
  theme: {
    extend: {
      fontFamily: {
        head: ['Sora', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Consolas', 'monospace'],
      },
      colors: {
        'deep-plum':     '#21172B',
        'dark-purple':   '#39264B',
        'med-purple':    '#68458A',
        'soft-purple':   '#9670B9',
        'light-lav':     '#C5A8E5',
        'pale-lav':      '#F3ECFA',
      },
    },
  },
  plugins: [],
}
