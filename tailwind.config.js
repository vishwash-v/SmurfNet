/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        riskHigh: '#dc2626',
        riskMedium: '#ea580c',
        riskLow: '#16a34a',
      },
    },
  },
  plugins: [],
}
