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
        aqua: "var(--color-aqua)",
        purple: "var(--color-purple)",
        coral: "var(--color-coral)",
        teal: "var(--color-teal)",
        text: "var(--color-text)",
        muted: "var(--color-muted)"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255, 107, 0, 0.24), 0 20px 80px rgba(36, 85, 255, 0.2)"
      },
      backgroundImage: {
        "warm-radial":
          "radial-gradient(circle at top left, rgba(255, 107, 0, 0.22), transparent 38%), radial-gradient(circle at top right, rgba(36, 85, 255, 0.14), transparent 32%), linear-gradient(180deg, rgba(255, 255, 255, 0.72), transparent)"
      }
    }
  },
  plugins: []
};

export default config;
