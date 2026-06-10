import { motion, useReducedMotion } from "framer-motion";
import { aboutBlocks, aboutMeta, aboutStats } from "../data/content";
import { getIcon } from "../lib/icons";
import { fadeUpItem, staggerContainer } from "../lib/motion";
import Section from "./Section";

// Cycle the brand accents across the highlight numbers.
const statAccents = [
  "from-cyan to-teal",
  "from-orange to-[#ff7a4d]",
  "from-teal to-cyan",
  "from-cyan to-orange",
];

/**
 * "Бидний тухай" — school profile: a stat strip (founded / students / staff /
 * license) plus three blocks (онцлог, цар хүрээ, эрхэм зорилго). Reachable from
 * the nav, which smooth-scrolls here.
 */
export default function About() {
  const reduce = useReducedMotion();

  return (
    <Section
      id="about"
      kicker={aboutMeta.kicker}
      title={aboutMeta.title}
      subtitle={aboutMeta.subtitle}
    >
      {/* Highlight stats */}
      <motion.div
        className="grid grid-cols-2 gap-4 sm:grid-cols-4"
        variants={staggerContainer(0.08)}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, amount: 0.3 }}
      >
        {aboutStats.map((s, i) => (
          <motion.div
            key={s.label}
            variants={reduce ? undefined : fadeUpItem}
            className="lumi-border rounded-2xl border border-line/10 bg-surface/[0.04] p-5 text-center backdrop-blur-xl"
          >
            <span
              className={`block bg-gradient-to-br bg-clip-text font-display text-3xl font-extrabold text-transparent sm:text-4xl ${
                statAccents[i % statAccents.length]
              }`}
            >
              {s.value}
            </span>
            <span className="mt-1.5 block text-xs font-medium text-mistdim sm:text-sm">
              {s.label}
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* Story blocks */}
      <motion.div
        className="mt-6 grid gap-5 lg:grid-cols-2"
        variants={staggerContainer(0.1)}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, amount: 0.15 }}
      >
        {aboutBlocks.map((b, i) => {
          const Icon = getIcon(b.icon);
          return (
            <motion.div
              key={b.title}
              variants={reduce ? undefined : fadeUpItem}
              className={`group lumi-border rounded-3xl border border-line/10 bg-surface/[0.04] p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-surface/[0.07] hover:shadow-glow-cyan ${
                i === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-grad-brand text-navy-950">
                <Icon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-fg">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mistdim sm:text-[15px]">
                {b.text}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
