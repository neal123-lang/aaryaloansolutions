import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          500: "#1565d8",
          600: "#0b57d0",
          950: "#071b3d",
        },
      },
       fontFamily: {
      sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
    },
    },
  },
  plugins: [],
};
export default config;
