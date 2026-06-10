import { motion, useReducedMotion } from "framer-motion";
import { howItWorks, whatIsVr } from "../data/content";
import { getIcon } from "../lib/icons";
import { fadeUpItem, staggerContainer } from "../lib/motion";
import Section from "./Section";

/**
 * "VR гэж юу вэ" — explains the tech (Quest 3S / WebXR / Three.js) for parents
 * in three simple points. Cards stagger in as the grid enters the viewport.
 */
export default function HowItWorks() {
  const reduce = useReducedMotion();

  return (
    <Section
      id="what-is-vr"
      kicker={whatIsVr.kicker}
      title={whatIsVr.title}
      subtitle={whatIsVr.subtitle}
    >
      <motion.div
        className="grid gap-5 sm:gap-6 md:grid-cols-3"
        variants={staggerContainer(0.12)}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, amount: 0.2 }}
      >
        {howItWorks.map((item, i) => {
          const Icon = getIcon(item.icon);
          return (
            <motion.div
              key={item.title}
              variants={reduce ? undefined : fadeUpItem}
              className="group lumi-border relative rounded-3xl border border-line/10 bg-surface/[0.04] p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-cyan"
            >
              <span className="absolute right-6 top-6 font-display text-sm font-bold text-fg/10">
                0{i + 1}
              </span>
              <span className="mb-5 inline-grid h-14 w-14 place-items-center rounded-2xl bg-grad-brand text-navy-950 shadow-glow-cyan">
                <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-fg">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mistdim">
                {item.text}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
