/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6600', // Vibrant Orange
        },
        secondary: {
          DEFAULT: '#4B2E2A', // Deep Chocolate Brown
        },
        accent: {
          DEFAULT: '#FDFCF8', // Light Cream/Beige tint
        },
      },
      borderRadius: {
        'none': '0px',
        DEFAULT: '0px',
      },
      fontFamily: {
        headline: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      }
    },
  },
  plugins: [],
}
