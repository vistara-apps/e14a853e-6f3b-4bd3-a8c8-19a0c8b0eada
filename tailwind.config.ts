import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design system color tokens from spec
        bg: "hsl(220 15% 95%)",
        accent: "hsl(160 70% 50%)",
        primary: "hsl(210 40% 40%)",
        surface: "hsl(220 15% 100%)",
        "text-primary": "hsl(220 15% 15%)",
        "text-secondary": "hsl(220 15% 45%)",

        // Extended color palette
        primary: {
          50: "hsl(210 40% 98%)",
          100: "hsl(210 40% 95%)",
          200: "hsl(210 40% 90%)",
          300: "hsl(210 40% 80%)",
          400: "hsl(210 40% 65%)",
          500: "hsl(210 40% 50%)",
          600: "hsl(210 40% 40%)",
          700: "hsl(210 40% 30%)",
          800: "hsl(210 40% 20%)",
          900: "hsl(210 40% 10%)",
          950: "hsl(210 40% 5%)",
        },
        accent: {
          50: "hsl(160 70% 98%)",
          100: "hsl(160 70% 95%)",
          200: "hsl(160 70% 90%)",
          300: "hsl(160 70% 80%)",
          400: "hsl(160 70% 65%)",
          500: "hsl(160 70% 50%)",
          600: "hsl(160 70% 40%)",
          700: "hsl(160 70% 30%)",
          800: "hsl(160 70% 20%)",
          900: "hsl(160 70% 10%)",
          950: "hsl(160 70% 5%)",
        },
      },
      spacing: {
        // Design system spacing tokens
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
      },
      borderRadius: {
        // Design system radius tokens
        lg: "12px",
        md: "8px",
        sm: "4px",
        xl: "16px",
      },
      fontSize: {
        // Design system typography
        body: ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        caption: ["14px", { lineHeight: "1.4", fontWeight: "400" }],
        display: ["32px", { lineHeight: "1.2", fontWeight: "700" }],
        heading: ["24px", { lineHeight: "1.3", fontWeight: "600" }],
      },
      boxShadow: {
        // Design system shadows
        card: "0 4px 12px hsla(220, 15%, 10%, 0.08)",
      },
      transitionDuration: {
        // Design system motion
        base: "200ms",
        fast: "100ms",
      },
      transitionTimingFunction: {
        // Design system easing
        base: "cubic-bezier(0.2, 0, 0.2, 1)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [],
};
export default config;
