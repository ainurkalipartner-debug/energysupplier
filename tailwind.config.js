/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          900: "#0a0c11",
          800: "#0f1218",
          700: "#141821",
          600: "#1c2230",
          500: "#262d3d",
        },
        steel: {
          900: "#2a2f38",
          800: "#363c47",
          700: "#454c59",
          600: "#5a6172",
          500: "#7a8294",
        },
        silver: {
          500: "#9ca3af",
          400: "#b5bcc8",
          300: "#cdd3dc",
        },
        electric: {
          600: "#1d4ed8",
          500: "#2563eb",
          400: "#3b82f6",
          300: "#60a5fa",
          200: "#93c5fd",
          glow: "#4dabff",
        },
        cyan: {
          500: "#06b6d4",
          400: "#22d3ee",
          300: "#67e8f9",
          200: "#a5f3fc",
          glow: "#00e5ff",
        },
        amber: {
          500: "#f59e0b",
          400: "#fbbf24",
          300: "#fcd34d",
          glow: "#ffb347",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.025em",
        ultra: "-0.04em",
      },
      boxShadow: {
        "glow-cyan": "0 0 40px rgba(34,211,238,0.35), 0 0 80px rgba(34,211,238,0.18)",
        "glow-electric":
          "0 0 30px rgba(77,171,255,0.4), 0 0 60px rgba(59,130,246,0.2)",
        "glow-amber": "0 0 30px rgba(251,191,36,0.35), 0 0 60px rgba(245,158,11,0.18)",
        "soft-inset": "inset 0 0 40px rgba(77,171,255,0.08)",
      },
      animation: {
        "grid-pulse": "gridPulse 8s ease-in-out infinite",
        "scan-line": "scanLine 6s linear infinite",
        "marquee": "marquee 40s linear infinite",
        "fade-up": "fadeUp 0.9s ease-out forwards",
        "glow-pulse": "glowPulse 3.6s ease-in-out infinite",
        "spark": "spark 1.5s ease-out infinite",
        "shimmer": "shimmer 3.4s linear infinite",
        "streak": "streak 9s linear infinite",
        "streak-slow": "streak 14s linear infinite",
        "float-slow": "floatSlow 10s ease-in-out infinite",
        "logo-pulse": "logoPulse 4s ease-in-out infinite",
      },
      keyframes: {
        gridPulse: {
          "0%, 100%": { opacity: "0.18" },
          "50%": { opacity: "0.32" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": {
            boxShadow:
              "0 0 30px rgba(34,211,238,0.18), 0 0 60px rgba(59,130,246,0.12)",
          },
          "50%": {
            boxShadow:
              "0 0 50px rgba(34,211,238,0.4), 0 0 100px rgba(59,130,246,0.25)",
          },
        },
        spark: {
          "0%": { opacity: "0", transform: "scale(0.5)" },
          "50%": { opacity: "1" },
          "100%": { opacity: "0", transform: "scale(1.5)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        streak: {
          "0%": { transform: "translateX(-30%) translateY(-30%) rotate(20deg)", opacity: "0" },
          "10%": { opacity: "0.55" },
          "90%": { opacity: "0.55" },
          "100%": { transform: "translateX(130%) translateY(130%) rotate(20deg)", opacity: "0" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        logoPulse: {
          "0%, 100%": { filter: "drop-shadow(0 0 14px rgba(34,211,238,0.35))" },
          "50%": { filter: "drop-shadow(0 0 26px rgba(34,211,238,0.65))" },
        },
      },
      backgroundImage: {
        "noise":
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.6 0 0 0 0 0.65 0 0 0 0 0.75 0 0 0 0.16 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        "grid":
          "linear-gradient(to right, rgba(180,200,230,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(180,200,230,0.06) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(ellipse at center, rgba(34,211,238,0.14), transparent 70%)",
        "energy-gradient":
          "linear-gradient(120deg, rgba(34,211,238,0.18), rgba(59,130,246,0.14) 38%, rgba(251,146,60,0.14) 78%, transparent)",
        "hero-spot":
          "radial-gradient(60% 50% at 70% 30%, rgba(34,211,238,0.22), transparent 70%), radial-gradient(40% 35% at 20% 80%, rgba(251,146,60,0.16), transparent 70%)",
        "btn-energy":
          "linear-gradient(120deg, #22d3ee 0%, #3b82f6 55%, #2563eb 100%)",
        "btn-energy-hover":
          "linear-gradient(120deg, #67e8f9 0%, #60a5fa 55%, #3b82f6 100%)",
      },
    },
  },
  plugins: [],
};
