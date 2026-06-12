import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "var(--brand-dark)",
          wine: "var(--brand-wine)",
          gold: "var(--brand-gold)",
          cream: "var(--brand-cream)",
          muted: "var(--brand-muted)"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Cormorant Garamond", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(31, 20, 17, 0.12)",
        gold: "0 18px 50px rgba(182, 139, 69, 0.18)"
      },
      backgroundImage: {
        "grain-soft":
          "linear-gradient(135deg, rgba(182,139,69,0.08), transparent 38%), linear-gradient(180deg, rgba(255,255,255,0.72), rgba(246,240,230,0.92))"
      }
    }
  },
  plugins: []
};

export default config;
