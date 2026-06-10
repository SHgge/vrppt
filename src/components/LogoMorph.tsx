import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { scrollToId } from "../lib/smoothScroll";
import Logo from "./ui/Logo";

/**
 * Scroll-linked logo morph. The big logo in the About section docks into the
 * nav-bar logo slot as the user scrolls down: it tracks its spot upward while
 * shrinking + drifting left, landing exactly on the header logo by the time it
 * would slip behind the bar. Driven by `[data-logo-anchor]` (About) and
 * `[data-logo-slot]` (header) measured live. Disabled under reduced motion —
 * both spots then show their own static logo.
 */
export default function LogoMorph() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const geom = useRef({
    px: 0, // anchor left (viewport)
    pTopDoc: 0, // anchor top in document coords
    pSize: 96, // anchor size
    tx: 0, // slot left
    ty: 12, // slot top (viewport)
    tSize: 44, // slot size
    END: 1, // scroll distance to dock
  });
  const [box, setBox] = useState(44);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const measure = () => {
      const a = document.querySelector<HTMLElement>("[data-logo-anchor]");
      const s = document.querySelector<HTMLElement>("[data-logo-slot]");
      if (!a || !s) return;
      const ar = a.getBoundingClientRect();
      const sr = s.getBoundingClientRect();
      const g = geom.current;
      g.px = ar.left;
      g.pTopDoc = ar.top + window.scrollY;
      g.pSize = ar.width;
      g.tx = sr.left;
      g.ty = sr.top;
      g.tSize = sr.width;
      g.END = Math.max(1, g.pTopDoc - g.ty);
      setBox(sr.width);
      setReady(true);
    };
    const raf = requestAnimationFrame(() => requestAnimationFrame(measure));
    const t = window.setTimeout(measure, 350);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [reduce]);

  // Absolute viewport position + scale, scrubbed by scroll (reads live geom).
  const x = useTransform(scrollY, (s) => {
    const g = geom.current;
    const p = Math.min(1, Math.max(0, s / g.END));
    return g.px + (g.tx - g.px) * p;
  });
  const y = useTransform(scrollY, (s) => {
    const g = geom.current;
    return Math.max(g.ty, g.pTopDoc - s); // track the anchor, clamp at the slot
  });
  const scale = useTransform(scrollY, (s) => {
    const g = geom.current;
    const p = Math.min(1, Math.max(0, s / g.END));
    const big = g.pSize / g.tSize;
    return big + (1 - big) * p;
  });

  if (reduce || !ready) return null;

  return (
    <motion.button
      type="button"
      aria-hidden="true"
      tabIndex={-1}
      onClick={() => scrollToId("about")}
      className="fixed left-0 top-0 z-[55] grid place-items-center"
      style={{ x, y, scale, width: box, height: box, transformOrigin: "top left" }}
    >
      <Logo className="h-full w-full drop-shadow-[0_5px_18px_rgba(0,191,255,0.2)]" />
    </motion.button>
  );
}
