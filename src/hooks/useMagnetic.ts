import { useEffect, useRef, type PointerEvent } from "react";
import { allowPointerMotion } from "../lib/capability";

/**
 * Elastic "magnetic" hover: the element drifts toward the pointer and springs
 * back on leave (desktop only). Pair with a CSS transition on `transform` for
 * the spring. No-op on touch / reduced motion.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35) {
  const ref = useRef<T>(null);
  const enabled = useRef(false);

  useEffect(() => {
    enabled.current = allowPointerMotion();
  }, []);

  const onPointerMove = (e: PointerEvent<T>) => {
    const el = ref.current;
    if (!el || !enabled.current) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0px, 0px)";
  };

  return { ref, onPointerMove, onPointerLeave };
}
