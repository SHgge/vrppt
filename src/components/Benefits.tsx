import { motion, useReducedMotion } from "framer-motion";
import { benefits, benefitsMeta } from "../data/content";
import { fadeUpItem, staggerContainer } from "../lib/motion";
import ScrollReveal from "./ScrollReveal";

// Cycle the brand accents across the four benefit numbers.
const numberAccents = [
  "from-cyan to-teal",
  "from-orange to-[#ff7a4d]",
  "from-teal to-cyan",
  "from-cyan to-orange",
];

/**
 * "Яагаад VR?" — four benefits on a deep navy band for contrast, each led by
 * a large gradient number. Cards stagger in and lift on hover.
 */
export default function Benefits() {
  const reduce = useReducedMotion();

  return (
    <section
      id="benefits"
      className="section-dark relative overflow-hidden scroll-mt-[84px] bg-gradient-to-br from-navy via-[#16114f] to-ink py-20 sm:py-24 lg:py-28 theme-dark"
    >
      {/* ambient glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-cyan/15 blur-3xl" />
        <div className="absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-orange/10 blur-3xl" />
      </div>

      <div className="container-content relative">
        <ScrollReveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
            {benefitsMeta.kicker}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            {benefitsMeta.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mist sm:text-lg">
            {benefitsMeta.subtitle}
          </p>
        </ScrollReveal>

        <motion.div
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer(0.1)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.2 }}
        >
          {benefits.map((b, i) => (
            <motion.div
              key={b.n}
              variants={reduce ? undefined : fadeUpItem}
              className="group lumi-border rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/[0.07] hover:shadow-glow-cyan"
            >
              <span
                className={`block bg-gradient-to-br bg-clip-text font-display text-4xl font-extrabold text-transparent ${
                  numberAccents[i % numberAccents.length]
                }`}
              >
                {b.n}
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mistdim">
                {b.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
