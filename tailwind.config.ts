import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./game/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0a0908",
        ash: "#17130f",
        ashLight: "#2b241d",
        ashBorder: "#3a3128",
        ember: "#e8542a",
        emberHot: "#ffb347",
        emberDim: "#8a3418",
        bone: "#e9e1d1",
        smoke: "#8d8272",
        blood: "#8f2d1f",
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "serif"],
        body: ["var(--font-spectral)", "serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
