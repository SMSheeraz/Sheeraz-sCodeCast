import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: { colors: { ink: "#0b1020", violet: "#8b5cf6", cyan: "#22d3ee" } } },
  plugins: []
};
export default config;
