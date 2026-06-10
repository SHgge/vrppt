import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { setLenis } from "../lib/lenisInstance";
import { prefersReducedMotion } from "../lib/capability";

/**
 * Initializes Lenis smooth scrolling, driven by a native rAF loop (no extra
 * animation lib on the critical path). Skipped under `prefers-reduced-motion`,
 * leaving fast native scrolling.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    setLenis(lenis);

    let id = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      id = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return <>{children}</>;
}
