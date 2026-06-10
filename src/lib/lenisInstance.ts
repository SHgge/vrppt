import type Lenis from "lenis";

/**
 * Module-level handle to the active Lenis instance so non-React helpers (e.g.
 * `scrollToId`) can drive smooth scrolling without prop-drilling a context.
 */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};

export const getLenis = (): Lenis | null => instance;
