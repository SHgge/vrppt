import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

type Props = {
  value: number;
  suffix?: string;
  label: string;
};

/**
 * A single stat that counts up from 0 to `value` the first time it scrolls
 * into view. Renders the final number immediately under reduced motion.
 */
export default function StatCounter({ value, suffix = "", label }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
        <span className="text-gradient">{display.toLocaleString("en-US")}</span>
        {suffix && <span className="text-gradient">{suffix}</span>}
      </div>
      <div className="mt-2 text-sm font-medium text-label sm:text-base">
        {label}
      </div>
    </div>
  );
}
