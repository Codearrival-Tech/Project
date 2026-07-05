/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Sets Plus Jakarta Sans for structural headings
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui'],
        // Sets Inter for detailed body context paragraphs
        body: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}