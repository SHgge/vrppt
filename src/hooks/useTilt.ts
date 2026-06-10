import { useEffect, useRef, type PointerEvent } from "react";
import { allowPointerMotion } from "../lib/capability";

/**
 * Pointer-driven 3D tilt + cursor glow for cards (desktop only). Writes CSS
 * custom properties the element consumes: `--rx`/`--ry` (rotation) and
 * `--gx`/`--gy` (glow position). No-op on touch / reduced motion.
 */
export function useTilt<T extends HTMLElement>(max = 7) {
  const ref = useRef<T>(null);
  const enabled = useRef(false);

  useEffect(() => {
    enabled.current = allowPointerMotion();
  }, []);

  const onPointerMove = (e: PointerEvent<T>) => {
    const el = ref.current;
    if (!el || !enabled.current) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${((0.5 - py) * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    el.style.setProperty("--glow", "1");
  };

  const onPointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--glow", "0");
  };

  return { ref, onPointerMove, onPointerLeave };
}
