import type { Accent } from "../data/content";

/**
 * Per-accent Tailwind class sets tuned for the dark UI. Full literal strings
 * (not built by concatenation) so Tailwind's content scanner keeps them.
 */
export const accentStyles: Record<
  Accent,
  {
    icon: string; // icon chip background + colour
    chip: string; // subject chip
    text: string; // accent text colour
    glow: string; // radial cursor-glow colour (rgba)
  }
> = {
  cyan: {
    icon: "bg-cyan/15 text-cyan-300",
    chip: "bg-cyan/15 text-cyan-300",
    text: "text-cyan-300",
    glow: "rgba(0,191,255,0.18)",
  },
  teal: {
    icon: "bg-teal/15 text-teal-400",
    chip: "bg-teal/15 text-teal-400",
    text: "text-teal-400",
    glow: "rgba(0,194,203,0.18)",
  },
  orange: {
    icon: "bg-orange/15 text-orange-400",
    chip: "bg-orange/15 text-orange-400",
    text: "text-orange-400",
    glow: "rgba(232,67,26,0.16)",
  },
};
