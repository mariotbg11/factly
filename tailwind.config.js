export default {
  theme: {
    extend: {
      keyframes: {
        tada: {
          "0%": { transform: "scale(1)" },
          "10%, 20%": { transform: "scale(0.9) rotate(-3deg)" },
          "30%, 50%, 70%, 90%": {
            transform: "scale(1.1) rotate(3deg)",
          },
          "40%, 60%, 80%": {
            transform: "scale(1.1) rotate(-3deg)",
          },
          "100%": { transform: "scale(1) rotate(0)" },
        },
      },
      animation: {
        tada: "tada 1s ease-in-out",
      },
      screens: {
        "max-500": { max: "500px" },
        "max-900": { max: "900px" },
        "max-1000": { max: "1000px" },
        "max-1200": { max: "1200px" },
      },
    },
  },
};
