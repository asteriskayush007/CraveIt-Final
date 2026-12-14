/** Bawaal design tokens. Every colour, font, radius, shadow and spacing step lives here. */
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    screens: {
      xs: "480px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
      "3xl": "1920px",
    },
    extend: {
      colors: {
        cream: { DEFAULT: "#FFF8EC", deep: "#FBEFD9" },
        surface: "#FFFFFF",
        ink: { DEFAULT: "#1C1917", soft: "#44403C" },
        muted: "#6B645F",
        line: { DEFAULT: "#EFE4D2", strong: "#DCCBAE" },
        haldi: { DEFAULT: "#FFBE0B", deep: "#F2AB00", soft: "#FFF0C2" },
        gulabi: { DEFAULT: "#FF4F81", deep: "#C81E54", soft: "#FFE3EB" },
        pudina: { DEFAULT: "#0E9F6E", deep: "#0A7752", soft: "#DDF5EA" },
        chili: { DEFAULT: "#D92D20", deep: "#B42318", soft: "#FDE4E1" },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "ui-sans-serif", "system-ui", "sans-serif"],
        body: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        display: ["clamp(2.75rem, 1.5rem + 6.2vw, 6.5rem)", { lineHeight: "0.92", letterSpacing: "-0.035em" }],
        h1: ["clamp(2rem, 1.4rem + 2.8vw, 3.75rem)", { lineHeight: "1", letterSpacing: "-0.03em" }],
        h2: ["clamp(1.5rem, 1.15rem + 1.5vw, 2.5rem)", { lineHeight: "1.05", letterSpacing: "-0.025em" }],
        h3: ["clamp(1.125rem, 1.05rem + 0.4vw, 1.375rem)", { lineHeight: "1.2", letterSpacing: "-0.015em" }],
        body: ["clamp(0.9375rem, 0.9rem + 0.15vw, 1rem)", { lineHeight: "1.55" }],
        small: ["clamp(0.8125rem, 0.79rem + 0.1vw, 0.875rem)", { lineHeight: "1.45" }],
        tiny: ["0.75rem", { lineHeight: "1.3", letterSpacing: "0.01em" }],
      },
      borderRadius: {
        sm: "8px",
        md: "12px",
        card: "16px",
        xl: "20px",
        sheet: "28px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(28,25,23,0.04), 0 6px 20px -8px rgba(28,25,23,0.08)",
        lift: "0 2px 4px rgba(28,25,23,0.05), 0 14px 32px -12px rgba(28,25,23,0.16)",
        sheet: "0 -12px 48px -12px rgba(28,25,23,0.28)",
        pop: "3px 3px 0 0 #1C1917",
      },
      spacing: {
        gutter: "clamp(16px, 4vw, 40px)",
        section: "clamp(40px, 6vw, 88px)",
        nav: "64px",
        bottomnav: "64px",
      },
      maxWidth: {
        page: "1440px",
      },
      keyframes: {
        shimmer: { "100%": { transform: "translateX(100%)" } },
        pop: {
          "0%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.18)" },
          "100%": { transform: "scale(1)" },
        },
        wiggle: {
          "0%,100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        steam: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "50%": { opacity: "1" },
          "100%": { opacity: "0", transform: "translateY(-8px)" },
        },
      },
      animation: {
        pop: "pop 320ms cubic-bezier(0.34,1.56,0.64,1)",
        wiggle: "wiggle 1.2s ease-in-out infinite",
        steam: "steam 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
