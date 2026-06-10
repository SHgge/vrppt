/**
 * Device / preference capability checks used to gate expensive motion and the
 * WebGL hero. Everything degrades to a calm, fast experience when in doubt.
 */
export const isBrowser = typeof window !== "undefined";

export function prefersReducedMotion(): boolean {
  return (
    isBrowser && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Coarse pointer / no-hover → treat as touch (phones, tablets). */
export function isTouch(): boolean {
  return (
    isBrowser && window.matchMedia("(hover: none), (pointer: coarse)").matches
  );
}

export function isSmallScreen(): boolean {
  return isBrowser && window.matchMedia("(max-width: 1023px)").matches;
}

export function supportsWebGL(): boolean {
  if (!isBrowser) return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

/** Pointer-driven effects (tilt, magnetic, custom glow) are desktop-only. */
export function allowPointerMotion(): boolean {
  return !prefersReducedMotion() && !isTouch();
}

/**
 * The heavy R3F hero only mounts on a capable, large, non-reduced-motion,
 * WebGL-supporting device — everywhere else shows the lightweight fallback.
 */
export function allow3D(): boolean {
  return (
    !prefersReducedMotion() &&
    !isTouch() &&
    !isSmallScreen() &&
    supportsWebGL()
  );
}
