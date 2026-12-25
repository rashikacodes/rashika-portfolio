/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        journal: {
          bg: "var(--j-bg)",
          sand: "var(--j-sand)",
          cream: "var(--j-cream)",
          paper: "var(--j-paper)",
          espresso: "var(--j-espresso)",
          mocha: "var(--j-mocha)",
          caramel: "var(--j-caramel)",
          sage: "var(--j-sage)",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
        hand: ["Caveat", "Dancing Script", "Segoe Script", "cursive"],
        mono: ["DM Mono", "monospace"],
      },
      animation: {
        marquee: "marquee 25s linear infinite",
        swing: "tagSwing 1.3s ease-out both",
        "postcard-fly": "postcardFly 0.9s ease-in-out",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        tagSwing: {
          "0%": { transform: "rotate(14deg)", opacity: "0" },
          "35%": { transform: "rotate(-8deg)", opacity: "1" },
          "65%": { transform: "rotate(4deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        postcardFly: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(-2deg)" },
        },
      },
    },
  },
  plugins: [],
};
