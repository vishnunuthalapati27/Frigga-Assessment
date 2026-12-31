/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#0B1020",
        surface: "#171F35",
        "surface-muted": "#111A2E",
        accent: "#8B5CF6",
        cyan: "#22D3EE",
        lime: "#A3E635",
        muted: "#94A3B8",
        line: "#293449"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["Source Code Pro", "ui-monospace", "monospace"]
      }
    }
  },
  plugins: []
};
