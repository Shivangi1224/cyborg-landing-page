/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Chakra Petch"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: '#07090d',
        graphite: '#0c1018',
        cyan: {
          DEFAULT: '#22d3ee',
          glow: '#06b6d4',
        },
        amber: {
          DEFAULT: '#f59e0b',
          glow: '#ffb000',
        },
      },
    },
  },
  plugins: [],
}
