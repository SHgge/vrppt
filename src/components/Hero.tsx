import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Award, ChevronDown } from "lucide-react";
import { brand, hero } from "../data/content";
import { scrollToId } from "../lib/smoothScroll";
import { fadeUpItem, staggerContainer } from "../lib/motion";
import Button from "./ui/Button";
import KineticText from "./KineticText";
import HeroPortal from "./HeroPortal";

/**
 * Hero: kinetic per-word headline, staggered supporting copy, a parallax
 * portal visual (WebGL or fallback) and a magnetic primary CTA. Text and
 * portal drift at different depths on scroll; all gated by reduced motion.
 */
export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yPortal = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 50]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-28"
    >
      <div className="container-content grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Text column */}
        <motion.div
          style={{ y: yText, opacity: fade }}
          className="text-center lg:text-left"
        >
          <motion.span
            className="kicker mx-auto lg:mx-0"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Award className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
            {hero.kicker}
          </motion.span>

          <h1 className="mt-5 text-[clamp(2.5rem,8vw,5.25rem)] font-extrabold leading-[1.03] tracking-tight text-fg">
            <KineticText
              segments={[
                { text: hero.headlineBefore },
                { text: hero.gradientWord, className: "text-gradient" },
                { text: hero.headlineAfter },
              ]}
              delay={0.15}
            />
          </h1>

          <motion.div
            variants={staggerContainer(0.12, 0.55)}
            initial={reduce ? false : "hidden"}
            animate={reduce ? undefined : "show"}
          >
            <motion.p
              variants={fadeUpItem}
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg lg:mx-0"
            >
              {hero.intro}
            </motion.p>

            {/* Tagline — exact brand string */}
            <motion.p
              variants={fadeUpItem}
              className="mt-6 font-display text-sm font-semibold sm:text-base"
            >
              <span className="text-gradient">{brand.tagline}</span>
            </motion.p>

            {/* School highlights — ties the hero to the "Бидний тухай" section */}
            <motion.ul
              variants={fadeUpItem}
              className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start"
            >
              {hero.highlights.map((h) => (
                <li
                  key={h}
                  className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-mist"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_2px_rgba(0,191,255,0.6)]" />
                  {h}
                </li>
              ))}
            </motion.ul>

            <motion.div
              variants={fadeUpItem}
              className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <Button
                size="lg"
                variant="primary"
                magnetic
                onClick={() => scrollToId(hero.primaryCta.id)}
              >
                {hero.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => scrollToId(hero.secondaryCta.id)}
              >
                {hero.secondaryCta.label}
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Portal visual */}
        <motion.div
          style={{ y: yPortal }}
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="order-first lg:order-last"
        >
          <HeroPortal />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <button
        type="button"
        onClick={() => scrollToId("lessons")}
        className="mx-auto mt-14 flex flex-col items-center gap-1.5 text-xs font-medium text-mistdim transition-colors hover:text-fg"
        aria-label={hero.scrollCue}
      >
        {hero.scrollCue}
        <motion.span
          animate={reduce ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </motion.span>
      </button>
    </section>
  );
}
