import { Fragment } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { maskUp, staggerContainer } from "../lib/motion";

export type Segment = { text: string; className?: string };

/**
 * Kinetic headline: each word rises from behind a clip mask in a staggered
 * sequence. `segments` lets a single word (e.g. the gradient word) carry its
 * own class. Collapses to plain, instant text under reduced motion.
 */
export default function KineticText({
  segments,
  className = "",
  stagger = 0.07,
  delay = 0.1,
}: {
  segments: Segment[];
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <span className={className}>
        {segments.map((s, i) => (
          <span key={i} className={s.className}>
            {s.text}
            {i < segments.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    );
  }

  // Flatten to words, preserving each segment's class.
  const words: { w: string; cls?: string }[] = [];
  segments.forEach((s) =>
    s.text
      .split(" ")
      .filter(Boolean)
      .forEach((w) => words.push({ w, cls: s.className }))
  );

  return (
    <motion.span
      className={className}
      style={{ display: "inline-block" }}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      animate="show"
    >
      {words.map((it, i) => (
        <Fragment key={i}>
          <span className="reveal-clip">
            <motion.span
              variants={maskUp}
              className={it.cls}
              style={{ display: "inline-block" }}
            >
              {it.w}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}
