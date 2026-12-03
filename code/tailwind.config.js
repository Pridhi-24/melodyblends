/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#0b0f19",
        darkCard: "#151c2c",
        darkBorder: "#1f293d",
        brandPrimary: "#6366f1",
        brandSecondary: "#a855f7",
        brandSuccess: "#10b981",
        textPrimary: "#f8fafc",
        textSecondary: "#94a3b8",
      }
    },
  },
  plugins: [],
}
