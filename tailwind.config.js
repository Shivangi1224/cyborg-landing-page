/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'orbitron': ['Chakra Petch', 'sans-serif'],
        'space': ['JetBrains Mono', 'monospace'],
      }
    },
  },
  plugins: [],
}
