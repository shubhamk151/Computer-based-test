/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      animation: {
        fadeIn: "fadeIn 0.3s ease-in-out",
        popIn: "popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      keyframes: {
        fadeIn: {
          "0%": {
            opacity: "0",
          },
          "100%": {
            opacity: "1",
          },
        },
        popIn: {
          "0%": {
            transform: "scale(0.8) translate(-50%, -50%)",
            opacity: "0",
          },
          "100%": {
            transform: "scale(1) translate(0, 0)",
            opacity: "1",
          },
        },
      },
    },
  },
  plugins: [],
};
