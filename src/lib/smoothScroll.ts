import { getLenis } from "./lenisInstance";

/**
 * Smoothly scrolls to a section by id, accounting for the sticky header.
 * Uses Lenis when active; otherwise falls back to native scroll (and an
 * instant jump under reduced motion). Offset kept in sync with
 * scroll-padding-top (index.css) and Section scroll-mt.
 */
const HEADER_OFFSET = 84;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(el, { offset: -HEADER_OFFSET });
    return;
  }

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
}
