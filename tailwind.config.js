/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        background: "#050816",
        secondary: "#0B1120",
        card: "rgba(255,255,255,0.05)",
        primary: "#00D4FF",
        accent: "#38BDF8",
        "primary-dark": "#0099BB",
        "accent-light": "#7DD3FC",
        "glow": "#00D4FF",
        "neon": "#00FFD4",
        "purple-glow": "#7C3AED",
        "dark-border": "rgba(0, 212, 255, 0.15)",
        "glass": "rgba(11, 17, 32, 0.8)",
      },
      fontFamily: {
        sans: ["'Inter'", "'Outfit'", "system-ui", "sans-serif"],
        display: ["'Outfit'", "'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      fontSize: {
        "2xs": "0.65rem",
        "8xl": "6rem",
        "9xl": "7.5rem",
        "10xl": "9rem",
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
        "128": "32rem",
        "144": "36rem",
      },
      letterSpacing: {
        "superwide": "0.3em",
        "ultrawide": "0.5em",
      },
      lineHeight: {
        "tight-hero": "1.05",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient": "radial-gradient(ellipse at 50% 50%, rgba(0, 212, 255, 0.15) 0%, rgba(5, 8, 22, 0) 70%)",
        "glow-primary": "radial-gradient(circle at center, rgba(0, 212, 255, 0.3), transparent 70%)",
        "glow-accent": "radial-gradient(circle at center, rgba(56, 189, 248, 0.3), transparent 70%)",
        "card-gradient": "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)",
        "section-gradient": "linear-gradient(180deg, #050816 0%, #0B1120 50%, #050816 100%)",
      },
      boxShadow: {
        "glow-sm": "0 0 10px rgba(0, 212, 255, 0.3)",
        "glow-md": "0 0 20px rgba(0, 212, 255, 0.4), 0 0 40px rgba(0, 212, 255, 0.1)",
        "glow-lg": "0 0 40px rgba(0, 212, 255, 0.5), 0 0 80px rgba(0, 212, 255, 0.2)",
        "glow-xl": "0 0 60px rgba(0, 212, 255, 0.6), 0 0 120px rgba(0, 212, 255, 0.3)",
        "card": "0 4px 24px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.06)",
        "card-hover": "0 8px 48px rgba(0, 212, 255, 0.2), 0 4px 24px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.1)",
        "navbar": "0 1px 0 rgba(0, 212, 255, 0.1), 0 4px 16px rgba(0, 0, 0, 0.3)",
        "button-glow": "0 0 20px rgba(0, 212, 255, 0.5), 0 4px 16px rgba(0, 0, 0, 0.3)",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "float-fast": "float 4s ease-in-out infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "spin-reverse": "spinReverse 15s linear infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "gradient-x": "gradientX 8s ease infinite",
        "orbit": "orbit 8s linear infinite",
        "orbit-reverse": "orbitReverse 12s linear infinite",
        "scan-line": "scanLine 3s linear infinite",
        "breathe": "breathe 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.6", boxShadow: "0 0 20px rgba(0, 212, 255, 0.3)" },
          "50%": { opacity: "1", boxShadow: "0 0 40px rgba(0, 212, 255, 0.6), 0 0 80px rgba(0, 212, 255, 0.2)" },
        },
        spinReverse: {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        gradientX: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        orbit: {
          from: { transform: "rotate(0deg) translateX(100px) rotate(0deg)" },
          to: { transform: "rotate(360deg) translateX(100px) rotate(-360deg)" },
        },
        orbitReverse: {
          from: { transform: "rotate(360deg) translateX(150px) rotate(-360deg)" },
          to: { transform: "rotate(0deg) translateX(150px) rotate(0deg)" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(100vh)", opacity: "0" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.7" },
          "50%": { transform: "scale(1.05)", opacity: "1" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "3rem",
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        "smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
        "bounce-sm": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      zIndex: {
        "60": "60",
        "70": "70",
        "80": "80",
        "90": "90",
        "100": "100",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/typography"),
  ],
};
