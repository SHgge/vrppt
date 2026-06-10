/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // ── ICS brand, expanded into a dark "Immersive Futurism" system ──
        navy: {
          DEFAULT: "#1A1464", // brand navy
          950: "#08061C", // deepest base
          900: "#0E0A2E", // page background
          850: "#130D3D", // raised surface
          800: "#1A1464",
          700: "#241C78",
          600: "#2E2690",
        },
        cyan: {
          DEFAULT: "#00BFFF",
          400: "#38CDFF",
          300: "#7FDDFF",
        },
        teal: {
          DEFAULT: "#00C2CB",
          400: "#33D0D7",
        },
        orange: {
          DEFAULT: "#E8431A", // rare "hot" accent — CTAs / key highlights only
          400: "#FF6A3D",
        },
        ink: "#06051A", // near-black base (dark accent bands)

        // ── Theme tokens (swap dark ↔ light via CSS vars in index.css) ──
        // mist/mistdim keep their names so existing usages adapt automatically.
        mist: "rgb(var(--fg-muted) / <alpha-value>)", // primary body text
        mistdim: "rgb(var(--fg-dim) / <alpha-value>)", // secondary text
        fg: "rgb(var(--fg) / <alpha-value>)", // headings / strong text
        base: "rgb(var(--base) / <alpha-value>)", // page background
        raised: "rgb(var(--raised) / <alpha-value>)", // raised surface
        surface: "rgb(var(--surface) / <alpha-value>)", // translucent card tint
        line: "rgb(var(--line) / <alpha-value>)", // translucent borders
        label: "rgb(var(--label) / <alpha-value>)", // neutral grey labels
      },
      fontFamily: {
        display: ['"Unbounded"', "system-ui", "sans-serif"],
        body: ['"Onest"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
        "4xl": "2.5rem",
      },
      boxShadow: {
        "elev-1": "0 1px 2px rgba(0,0,0,0.5)",
        "elev-2": "0 10px 30px -10px rgba(0,0,0,0.6)",
        "elev-3": "0 30px 70px -24px rgba(0,0,0,0.75)",
        "glow-cyan":
          "0 0 0 1px rgba(0,191,255,0.22), 0 22px 70px -22px rgba(0,191,255,0.55)",
        "glow-teal":
          "0 0 0 1px rgba(0,194,203,0.22), 0 22px 70px -22px rgba(0,194,203,0.5)",
        "glow-orange":
          "0 0 0 1px rgba(232,67,26,0.3), 0 20px 56px -18px rgba(232,67,26,0.6)",
      },
      backgroundImage: {
        "grad-brand": "linear-gradient(100deg,#00BFFF 0%,#00C2CB 100%)",
        "grad-accent": "linear-gradient(120deg,#E8431A 0%,#FF7A4D 100%)",
        "grad-navy": "linear-gradient(160deg,#130D3D 0%,#0E0A2E 60%,#08061C 100%)",
        "grad-text": "linear-gradient(100deg,#7FDDFF 0%,#33D0D7 60%,#00BFFF 100%)",
      },
      keyframes: {
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(2%, -3%, 0)" },
        },
        sheen: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "float-slow": "float-slow 6s ease-in-out infinite",
        "spin-slow": "spin-slow 40s linear infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
        drift: "drift 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
