/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(240 5.9% 10%)",
        accent: "hsl(208 91% 42%)",
        bg: "hsl(240 5.9% 95%)",
        surface: "hsl(0 0% 100%)",
        textPrimary: "hsl(240 5.9% 10%)",
        textSecondary: "hsl(240 5.9% 30%)",
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 2px 4px hsla(0, 0%, 0%, 0.08)',
      },
    },
  },
  plugins: [],
}