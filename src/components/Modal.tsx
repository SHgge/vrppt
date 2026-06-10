import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { ui } from "../data/content";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";

type Props = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  /** Accessible label for the dialog. */
  ariaLabel: string;
  /** Constrain width: default for content modals, "image" for the lightbox. */
  size?: "default" | "image";
  closeLabel?: string;
  /** Suspend Escape/backdrop close (e.g. while a nested lightbox is open). */
  disableClose?: boolean;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * Accessible modal dialog: portals to <body>, locks scroll, marks the rest of
 * the app `inert` (background not focusable / hidden from AT), traps Tab focus,
 * closes on Escape / backdrop click, and restores focus to the trigger on close.
 */
export default function Modal({
  open,
  onClose,
  children,
  ariaLabel,
  size = "default",
  closeLabel = ui.close,
  disableClose = false,
}: Props) {
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useLockBodyScroll(open);

  // Make the rest of the app inert while open; restore focus to trigger on close.
  useEffect(() => {
    if (!open) return;
    const root = document.getElementById("root");
    const previouslyFocused = document.activeElement as HTMLElement | null;
    root?.setAttribute("inert", "");
    root?.setAttribute("aria-hidden", "true");
    return () => {
      root?.removeAttribute("inert");
      root?.removeAttribute("aria-hidden");
      previouslyFocused?.focus?.();
    };
  }, [open]);

  // While a nested overlay (the photo lightbox) owns interaction, make this
  // dialog inert so its close button / content can't be tabbed to or clicked —
  // preventing the lesson modal from closing and orphaning the lightbox.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && disableClose) d.setAttribute("inert", "");
    else d.removeAttribute("inert");
  }, [open, disableClose]);

  // Escape to close, focus the close button on open, and trap Tab focus.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      // A nested overlay (e.g. the photo lightbox) owns interaction — it
      // provides its own focus trap + Escape, so we fully delegate to it here.
      if (disableClose) return;
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const nodes =
          dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
        if (!nodes || nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => closeRef.current?.focus(), 30);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open, onClose, disableClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          // Lenis (smooth scroll) hijacks wheel globally; this opts the whole
          // overlay out so the dialog's inner overflow-y-auto scrolls natively.
          data-lenis-prevent
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
            onClick={disableClose ? undefined : onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
            className={`relative z-10 w-full ${
              size === "image" ? "max-w-4xl" : "max-w-lg sm:max-w-xl"
            }`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="absolute right-2 top-2 z-20 grid h-11 w-11 place-items-center rounded-full bg-white text-navy shadow-elev-2 transition hover:bg-navy hover:text-white sm:-right-3 sm:-top-3"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
