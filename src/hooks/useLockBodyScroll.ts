import { useEffect } from "react";

/**
 * Locks page scrolling while a modal or lightbox is open, restoring the
 * previous overflow on close. The scrollbar gutter is kept reserved globally
 * via `scrollbar-gutter: stable` (index.css), so locking does not shift the
 * page or the fixed header — no manual padding compensation needed.
 */
export function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}
