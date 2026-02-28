/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // This ensures Tailwind "sees" your Audit.jsx
  ],
  theme: {
    extend: {
      colors: {
        // Adding custom colors used in the professional code
        brand: {
          dark: "#0a0c10",
          surface: "#161b22",
          accent: "#6366f1",
        }
      },
    },
  },
  plugins: [],
}