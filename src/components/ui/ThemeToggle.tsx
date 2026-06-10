import { Moon, Sun } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTheme } from "../../hooks/useTheme";

/**
 * Dark ↔ light theme toggle. A single instance lives in the header; the store
 * keeps everything in sync. Sun shows in dark mode (tap → go light) and vice
 * versa.
 */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const reduce = useReducedMotion();
  const isLight = theme === "light";
  const Icon = isLight ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? "Харанхуй горимд шилжих" : "Гэрэлтэй горимд шилжих"}
      title={isLight ? "Харанхуй горим" : "Гэрэлтэй горим"}
      className={`grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl text-fg/75 transition-colors hover:bg-surface/10 hover:text-fg ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={reduce ? false : { rotate: -90, opacity: 0, scale: 0.6 }}
          animate={reduce ? {} : { rotate: 0, opacity: 1, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="grid place-items-center"
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
