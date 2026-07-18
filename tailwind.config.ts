import type { Config } from "tailwindcss";

const config: Config = {
    darkMode: "class",
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                border: "var(--border)",
                card: "var(--card)",
                "card-foreground": "var(--card-foreground)",
                primary: {
                    DEFAULT: "var(--primary)",
                    light: "var(--primary-light)",
                },
                secondary: "var(--secondary)",
                accent: {
                    DEFAULT: "var(--accent)",
                    light: "var(--accent-light)",
                },
                muted: {
                    DEFAULT: "var(--muted)",
                    foreground: "var(--muted-foreground)",
                },
                danger: "var(--danger)",
                warning: "var(--warning)",
                success: "var(--success)",
                sidebar: {
                    DEFAULT: "var(--sidebar)",
                    foreground: "var(--sidebar-foreground)",
                    active: "var(--sidebar-active)",
                }
            },
        },
    },
    plugins: [],
};
export default config;
