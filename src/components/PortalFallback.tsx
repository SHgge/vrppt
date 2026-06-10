import { motion, useReducedMotion } from "framer-motion";
import { Atom, Orbit, Headset } from "lucide-react";
import { hero } from "../data/content";

/**
 * Lightweight CSS/SVG VR headset shown wherever the WebGL hero is gated off
 * (phones, reduced motion, no WebGL). A glowing visor with two lenses, a head
 * strap and floating glass chips — the same VR idea as the 3D scene, near-zero
 * cost. Most parents are on mobile, so this is what they actually see.
 */
export default function PortalFallback() {
  const reduce = useReducedMotion();

  const float = (delay = 0) =>
    reduce
      ? {}
      : {
          animate: { y: [0, -10, 0] },
          transition: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut" as const,
            delay,
          },
        };

  const lensPulse = reduce
    ? {}
    : {
        animate: { opacity: [0.7, 1, 0.7] },
        transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" as const },
      };

  const chips = [
    { icon: Orbit, label: hero.visualChips[0], tone: "text-cyan-300" },
    { icon: Atom, label: hero.visualChips[1], tone: "text-orange-400" },
    { icon: Headset, label: hero.visualChips[2], tone: "text-teal-400" },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-md select-none"
    >
      {/* core glow */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="h-44 w-56 rounded-full bg-cyan/25 blur-[72px]" />
      </div>

      {/* VR headset */}
      <motion.div className="absolute inset-0 grid place-items-center" {...float(0)}>
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full"
          style={{ filter: "drop-shadow(0 0 22px rgba(0,194,203,0.45))" }}
        >
          <defs>
            <linearGradient id="vrBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#12305a" />
              <stop offset="1" stopColor="#06162c" />
            </linearGradient>
            <linearGradient id="vrStrap" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#00BFFF" />
              <stop offset="1" stopColor="#00C2CB" />
            </linearGradient>
            <radialGradient id="vrLens" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#CFF3FF" />
              <stop offset="45%" stopColor="#34CFE0" />
              <stop offset="100%" stopColor="#00C2CB" stopOpacity="0" />
            </radialGradient>
            <filter id="vrGlow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* head strap loop (behind) */}
          <ellipse
            cx="160"
            cy="164"
            rx="146"
            ry="62"
            fill="none"
            stroke="url(#vrStrap)"
            strokeWidth="9"
            strokeLinecap="round"
            opacity="0.5"
            transform="rotate(-8 160 160)"
          />

          {/* visor housing */}
          <rect
            x="56"
            y="100"
            width="208"
            height="120"
            rx="46"
            fill="url(#vrBody)"
            stroke="#00C2CB"
            strokeWidth="2.5"
          />
          {/* faceplate */}
          <rect
            x="74"
            y="116"
            width="172"
            height="88"
            rx="32"
            fill="#06121f"
            opacity="0.92"
          />
          {/* glowing brow line */}
          <rect
            x="106"
            y="127"
            width="108"
            height="8"
            rx="4"
            fill="#00C2CB"
            filter="url(#vrGlow)"
          />

          {/* lenses */}
          {[120, 200].map((cx) => (
            <g key={cx}>
              <circle
                cx={cx}
                cy="168"
                r="30"
                fill="none"
                stroke="#00BFFF"
                strokeWidth="6"
              />
              <motion.circle
                cx={cx}
                cy="168"
                r="22"
                fill="url(#vrLens)"
                filter="url(#vrGlow)"
                {...lensPulse}
              />
            </g>
          ))}

          {/* sensor dots */}
          {[
            [98, 198],
            [222, 198],
            [160, 207],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="4" fill="#7FDDFF" />
          ))}
        </svg>
      </motion.div>

      {/* floating glass chips */}
      <motion.div
        {...float(0)}
        className="glass absolute left-1 top-10 flex items-center gap-2 rounded-2xl px-3 py-2 shadow-elev-2 sm:-left-1"
      >
        <span className={`grid h-8 w-8 place-items-center rounded-xl bg-white/10 ${chips[0].tone}`}>
          <Orbit className="h-4 w-4" />
        </span>
        <span className="text-xs font-semibold text-white">{chips[0].label}</span>
      </motion.div>

      <motion.div
        {...float(1.2)}
        className="glass absolute right-1 top-1/3 flex items-center gap-2 rounded-2xl px-3 py-2 shadow-elev-2 sm:-right-2"
      >
        <span className={`grid h-8 w-8 place-items-center rounded-xl bg-white/10 ${chips[1].tone}`}>
          <Atom className="h-4 w-4" />
        </span>
        <span className="text-xs font-semibold text-white">{chips[1].label}</span>
      </motion.div>

      <motion.div
        {...float(0.6)}
        className="glass absolute bottom-8 left-6 flex items-center gap-2 rounded-2xl px-3 py-2 shadow-elev-2"
      >
        <span className={`grid h-8 w-8 place-items-center rounded-xl bg-white/10 ${chips[2].tone}`}>
          <Headset className="h-4 w-4" />
        </span>
        <span className="text-xs font-semibold text-white">{chips[2].label}</span>
      </motion.div>
    </div>
  );
}
