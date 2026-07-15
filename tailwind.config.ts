import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"], theme: { extend: { colors: { cream: "#fbf7ef", linen: "#efe4d4", clay: "#9f6f58", moss: "#67745c", ink: "#302720", cocoa: "#5b4035" }, fontFamily: { serif: ["var(--font-serif)", "Georgia", "serif"], sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"] }, boxShadow: { soft: "0 24px 70px rgba(48, 39, 32, 0.10)" } } } };
export default config;
