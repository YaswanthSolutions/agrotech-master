/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  
  theme: {
    extend: {
      colors:{
        primary: '#2E7D32',
        secondary: '#4CAF50',
        accent: '#FFC107',
      }
    },
  },
  plugins: [],
}

