/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#E63946",
        "primary-dark": "#C62839",
        secondary: "#FFB703",
        bg: "#FFF8F2",
        ink: "#1F2937",
        success: "#10B981",
        crust: "#F2C879",
        sauce: "#D6432E",
        cheese: "#FFD966",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 45px -20px rgba(31, 41, 55, 0.25)",
        card: "0 10px 30px -12px rgba(31, 41, 55, 0.18)",
      },
      borderRadius: {
        xl2: "1.75rem",
      },
      keyframes: {
        steam: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "0.6" },
          "50%": { transform: "translateY(-14px) scale(1.15)", opacity: "0.25" },
          "100%": { transform: "translateY(-28px) scale(1.3)", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        steam: "steam 2.6s ease-in-out infinite",
        float: "float 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
