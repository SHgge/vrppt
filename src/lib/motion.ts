import type { Variants } from "framer-motion";

/**
 * Shared Framer Motion variants. Components consume these so every scroll
 * reveal, stagger and hover lift behaves identically across the site.
 *
 * Reduced motion is handled at the component layer with `useReducedMotion()`
 * (see `ScrollReveal` / `Hero`), which swaps these for instant variants.
 */

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Fade + rise used by almost every revealed block. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

/** Smaller rise for items inside a staggered group. */
export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
};

/** Parent that staggers its children's reveal. */
export const staggerContainer = (stagger = 0.1, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/** Per-word mask reveal — the inner span rises from under a clipped wrapper. */
export const maskUp: Variants = {
  hidden: { y: "115%" },
  show: { y: 0, transition: { duration: 0.85, ease: EASE_OUT } },
};

/** Clip-path + rise used for richer section reveals. */
export const clipReveal: Variants = {
  hidden: { opacity: 0, y: 28, clipPath: "inset(0 0 12% 0)" },
  show: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.75, ease: EASE_OUT },
  },
};

/** Instant variants substituted when the user prefers reduced motion. */
export const noMotion: Variants = {
  hidden: { opacity: 1, y: 0 },
  show: { opacity: 1, y: 0, transition: { duration: 0 } },
};
