import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { brand, nav, ui } from "../data/content";
import { scrollToId } from "../lib/smoothScroll";
import Logo from "./ui/Logo";
import ThemeToggle from "./ui/ThemeToggle";

/**
 * Sticky header: transparent over the hero, then turns to a frosted white bar
 * once the page is scrolled. Smooth-scroll anchors + an accessible mobile menu.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || menuOpen
          ? "border-b border-line/10 bg-base/70 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="container-content flex h-[68px] items-center justify-between">
        <button
          type="button"
          onClick={() => go("about")}
          data-logo-slot
          className="flex items-center rounded-xl"
          aria-label={`${brand.name} — нүүр хэсэг`}
        >
          {/* Hidden while the scroll-morph logo docks here; shown statically
              under reduced motion. */}
          <Logo className={`h-11 w-11 ${reduce ? "" : "opacity-0"}`} />
        </button>

        <div className="flex items-center gap-1.5">
          {/* Desktop nav — "Холбоо барих" линкийг алгасна; баруун талын
              онцолсон CTA товч түүний үүргийг гүйцэтгэнэ (давхардлыг арилгав). */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Үндсэн цэс">
          {nav
            .filter((item) => item.id !== "contact")
            .map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="rounded-full px-4 py-2 text-sm font-medium text-mist transition-colors hover:bg-surface/5 hover:text-fg"
              >
                {item.label}
              </button>
            ))}
          <button
            type="button"
            onClick={() => go("contact")}
            className="ml-2 rounded-full bg-surface/10 px-4 py-2 text-sm font-semibold text-fg ring-1 ring-inset ring-line/15 backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-surface/15"
          >
            {ui.contactCta}
          </button>
        </nav>

          {/* Theme toggle — always visible (desktop + mobile) */}
          <ThemeToggle />

          {/* Mobile toggle */}
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl text-fg hover:bg-surface/10 md:hidden"
            aria-label={menuOpen ? ui.menuClose : ui.menuOpen}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            aria-label="Гар утасны цэс"
            className="overflow-hidden border-t border-line/10 bg-base/95 backdrop-blur-xl md:hidden"
            initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-content flex flex-col gap-1 py-4">
              {nav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => go(item.id)}
                  className="rounded-xl px-4 py-3 text-left text-base font-medium text-mist hover:bg-surface/5 hover:text-fg"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
