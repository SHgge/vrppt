import { motion, useReducedMotion } from "framer-motion";
import { Award, ChevronDown, MapPin, Target } from "lucide-react";
import { aboutMeta, brand, schoolIntro } from "../data/content";
import { fadeUpItem, staggerContainer } from "../lib/motion";
import { scrollToId } from "../lib/smoothScroll";
import Logo from "./ui/Logo";

const statAccents = [
  "from-cyan to-teal",
  "from-orange to-[#ff7a4d]",
  "from-teal to-cyan",
  "from-cyan to-orange",
  "from-teal to-cyan",
  "from-cyan to-orange",
];

/**
 * "Бидний тухай" — the school intro as a plain top section (no overlay/slide):
 * static logo, pillars, STEAM, key figures, Амжилт Групп, achievements, vision.
 * The first thing on the page, sitting above the hero. Gentle scroll-reveal.
 */
export default function AboutIntro() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about"
      className="relative scroll-mt-[84px] overflow-hidden pt-28 pb-14 sm:pt-32 lg:pt-36"
    >
      {/* ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-10 h-80 w-[42rem] max-w-[92vw] -translate-x-1/2 rounded-full bg-cyan/12 blur-[120px]" />
      </div>

      <div className="container-content relative">
        <motion.div
          variants={reduce ? undefined : staggerContainer(0.06, 0.05)}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, amount: 0.1 }}
          className="mx-auto w-full max-w-3xl text-center"
        >
          {/* Logo anchor — the scroll-morph logo overlays this and docks into
              the nav bar. Under reduced motion this static logo shows instead. */}
          <div
            data-logo-anchor
            className={`mx-auto w-max ${reduce ? "" : "opacity-0"}`}
          >
            <Logo className="h-[6.5rem] w-[6.5rem] sm:h-[7.8rem] sm:w-[7.8rem]" />
          </div>

          <motion.span variants={fadeUpItem} className="kicker mx-auto mt-5">
            {aboutMeta.kicker}
          </motion.span>
          <motion.h1
            variants={fadeUpItem}
            className="mt-3 text-[clamp(1.8rem,5vw,2.8rem)] font-bold tracking-tight text-fg"
          >
            {aboutMeta.title}
          </motion.h1>
          <motion.p
            variants={fadeUpItem}
            className="mt-2 font-display text-sm font-semibold sm:text-base"
          >
            <span className="text-gradient">{brand.tagline}</span>
          </motion.p>

          {/* Pillars */}
          <motion.div
            variants={fadeUpItem}
            className="mt-4 flex flex-wrap items-center justify-center gap-2"
          >
            {schoolIntro.pillars.map((p) => (
              <span
                key={p}
                className="glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-fg"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-[0_0_8px_2px_rgba(0,191,255,0.6)]" />
                {p}
              </span>
            ))}
          </motion.div>

          <motion.p
            variants={fadeUpItem}
            className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-mistdim sm:text-[15px]"
          >
            {aboutMeta.subtitle}
          </motion.p>

          {/* STEAM */}
          <motion.div
            variants={fadeUpItem}
            className="glass lumi-border mx-auto mt-7 max-w-2xl rounded-2xl p-5 text-left sm:p-6"
          >
            <h2 className="text-center text-sm font-bold uppercase tracking-[0.16em] text-fg">
              {schoolIntro.steam.title}
            </h2>
            <div className="mt-4 flex flex-wrap justify-center gap-2.5">
              {schoolIntro.steam.items.map((it) => (
                <div key={it.k} className="flex w-14 flex-col items-center gap-1">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-grad-brand font-display text-lg font-extrabold text-navy-950">
                    {it.k}
                  </span>
                  <span className="text-[10px] font-medium leading-tight text-mistdim">
                    {it.label}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs leading-relaxed text-mistdim sm:text-sm">
              {schoolIntro.steam.text}
            </p>
          </motion.div>

          {/* Key figures */}
          <motion.div
            variants={fadeUpItem}
            className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3"
          >
            {schoolIntro.stats.map((s, i) => (
              <div
                key={s.label}
                className="glass lumi-border rounded-2xl p-4 text-left"
              >
                <span
                  className={`block bg-gradient-to-br bg-clip-text font-display text-2xl font-extrabold text-transparent sm:text-[1.75rem] ${
                    statAccents[i % statAccents.length]
                  }`}
                >
                  {s.value}
                </span>
                <span className="mt-0.5 block text-xs font-semibold text-fg">
                  {s.label}
                </span>
                <span className="block text-[11px] text-label">{s.sub}</span>
              </div>
            ))}
          </motion.div>

          {/* Амжилт Групп */}
          <motion.div
            variants={fadeUpItem}
            className="glass mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-2xl px-5 py-3 text-xs sm:text-sm"
          >
            <span className="font-display font-bold text-fg">
              {schoolIntro.group.name}
            </span>
            {schoolIntro.group.facts.map((f) => (
              <span key={f} className="flex items-center gap-3 text-mistdim">
                <span className="text-cyan">·</span>
                {f}
              </span>
            ))}
          </motion.div>

          {/* Achievements */}
          <motion.div variants={fadeUpItem} className="mt-7">
            <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-mistdim">
              <Award className="h-4 w-4 text-cyan" aria-hidden="true" />
              {schoolIntro.certsTitle}
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {schoolIntro.certs.map((c) => (
                <span
                  key={c}
                  className="glass rounded-full px-3 py-1.5 text-xs font-medium text-fg"
                >
                  {c}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            variants={fadeUpItem}
            className="lumi-border mx-auto mt-6 flex max-w-xl items-start gap-2.5 rounded-2xl border border-line/10 bg-surface/[0.04] px-5 py-3.5 text-left"
          >
            <Target
              className="mt-0.5 h-4 w-4 shrink-0 text-orange-400"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-mist">
              <span className="font-semibold text-fg">Алсын хараа: </span>
              {schoolIntro.vision}
            </p>
          </motion.div>

          {/* Location */}
          <motion.p
            variants={fadeUpItem}
            className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-2 text-xs text-label"
          >
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {schoolIntro.location}
            <span className="text-cyan">·</span>
            {brand.since}
          </motion.p>

          {/* Scroll cue → hero */}
          <motion.div variants={fadeUpItem} className="mt-9">
            <button
              type="button"
              onClick={() => scrollToId("top")}
              className="inline-flex items-center gap-2 rounded-full bg-grad-brand px-6 py-3 text-sm font-semibold text-navy-950 shadow-glow-cyan transition-transform hover:scale-105"
            >
              VR хөтөлбөртэй танилцах
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
