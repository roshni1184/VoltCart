/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0F172A",
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
          950: "#020617",
        },

        accent: {
          DEFAULT: "#D4AF37",
          50: "#FFFDF4",
          100: "#FCF6D8",
          200: "#F8E9A3",
          300: "#F2D86B",
          400: "#E8C547",
          500: "#D4AF37",
          600: "#B88E22",
          700: "#946D1A",
          800: "#715116",
          900: "#5A4012",
        },

        neutral: {
          DEFAULT: "#475569",
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
          900: "#0F172A",
        },

        surface: "#FFFFFF",
        background: "#F8FAFC",
      },

      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },

      boxShadow: {
        card: "0 4px 12px rgba(15,23,42,0.08)",
        cardHover: "0 20px 40px rgba(15,23,42,0.15)",
        navbar: "0 4px 20px rgba(15,23,42,0.08)",
        button: "0 10px 25px rgba(212,175,55,0.25)",
      },

      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },

      backgroundImage: {
        stitch:
          "repeating-linear-gradient(90deg,currentColor 0,currentColor 8px,transparent 8px,transparent 16px)",

        hero:
          "linear-gradient(135deg,#020617 0%,#0F172A 35%,#1E293B 100%)",

        gold:
          "linear-gradient(135deg,#F8E9A3 0%,#D4AF37 50%,#B88E22 100%)",
      },

      animation: {
        marquee: "marquee 30s linear infinite",
        float: "float 4s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },

      keyframes: {
        marquee: {
          "0%": {
            transform: "translateX(0)",
          },
          "100%": {
            transform: "translateX(-50%)",
          },
        },

        float: {
          "0%,100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-10px)",
          },
        },

        glow: {
          "0%": {
            boxShadow: "0 0 5px rgba(212,175,55,.3)",
          },
          "100%": {
            boxShadow: "0 0 20px rgba(212,175,55,.7)",
          },
        },
      },
    },
  },

  plugins: [],
};