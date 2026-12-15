import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx}"], theme: { extend: { colors: { ink: "#080B14", panel: "#111827", violet: "#8B5CF6" }, boxShadow: { glow: "0 0 45px rgba(139,92,246,.18)" } } }, plugins: [] };
export default config;