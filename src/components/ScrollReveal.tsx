import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { clipReveal, noMotion } from "../lib/motion";

type Props = {
  children: ReactNode;
  /** Override the default fade-up variants. */
  variants?: Variants;
  className?: string;
  /** Reveal a touch earlier/later by adjusting the viewport margin. */
  amount?: number;
  delay?: number;
  as?: "div" | "li" | "section" | "article";
};

/**
 * Wraps content in a scroll-triggered fade-up. Animates once when it enters
 * the viewport and collapses to an instant show when the user prefers
 * reduced motion.
 */
export default function ScrollReveal({
  children,
  variants,
  className,
  amount = 0.2,
  delay = 0,
  as = "div",
}: Props) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      variants={reduce ? noMotion : variants ?? clipReveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </MotionTag>
  );
}
