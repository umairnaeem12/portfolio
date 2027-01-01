/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        page: "#f4f1fb",
        ink: "#1b1038",
        muted: "#5d5378",
        line: "#ddd6ee",
        violet: "#5a2bff",
        yellow: "#ffd53d",
        pink: "#ffb3d1",
        mint: "#b6f0d6",
      },
      borderRadius: { tile: "1.875rem" },
      fontFamily: {
        sans: ['"Bricolage Grotesque Variable"', "system-ui", "sans-serif"],
      },
      maxWidth: { site: "100rem" },
      transitionTimingFunction: { smooth: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [
    // Laptop screens with little height, where the held diagnosis panel needs to be smaller.
    // A variant, because a raw entry in `screens` switches off every `max-*` class.
    ({ addVariant }) => addVariant("short", "@media (min-width: 1024px) and (max-height: 48rem)"),
  ],
};
