import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        card: "var(--color-card)",
        line: "var(--color-line)",
        accent: "var(--color-accent)",
        accent2: "var(--color-accent-2)",
        text: "var(--color-text)",
        muted: "var(--color-muted)"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(245, 158, 11, 0.18), 0 20px 80px rgba(251, 146, 60, 0.2)"
      },
      backgroundImage: {
        "warm-radial":
          "radial-gradient(circle at top left, rgba(245, 158, 11, 0.22), transparent 38%), radial-gradient(circle at top right, rgba(251, 113, 133, 0.12), transparent 32%), linear-gradient(180deg, rgba(255, 255, 255, 0.03), transparent)"
      }
    }
  },
  plugins: []
};

export default config;
