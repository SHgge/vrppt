import { studentMedia, studentWorks, studentWorksMeta } from "../data/content";
import Section from "./Section";
import ScrollReveal from "./ScrollReveal";
import MediaGallery from "./media/MediaGallery";

/**
 * "Сурагчдын бүтээл" — student-made VR/3D projects. Each work alternates as an
 * editorial two-column block (text ↔ media) that collapses to a clean stack on
 * mobile; media uses the compact bento. `data-nosnippet` keeps student media
 * out of search snippets.
 */
export default function StudentWorks() {
  const nosnippet = studentMedia.noindexImages ? { "data-nosnippet": "" } : {};

  if (studentWorks.length === 0) return null;

  return (
    <Section
      id="student-works"
      kicker={studentWorksMeta.kicker}
      title={studentWorksMeta.title}
      subtitle={studentWorksMeta.subtitle}
    >
      <div className="space-y-14 sm:space-y-20" {...nosnippet}>
        {studentWorks.map((work, i) => {
          const flip = i % 2 === 1;
          return (
            <div
              key={work.title}
              className="grid items-center gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10"
            >
              <ScrollReveal as="div" className={flip ? "lg:order-2" : ""}>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-gradient font-display text-xl font-bold tracking-tight sm:text-2xl">
                    {work.title}
                  </h3>
                  {work.author && (
                    <span className="rounded-full bg-surface/5 px-2.5 py-1 text-xs font-medium text-cyan-300 ring-1 ring-inset ring-line/10">
                      {work.author}
                    </span>
                  )}
                </div>
                <div className="mt-3 h-px w-10 bg-gradient-to-r from-cyan to-transparent" />
                <p className="mt-3 text-sm leading-relaxed text-mistdim sm:text-base">
                  {work.description}
                </p>
              </ScrollReveal>

              <div className={flip ? "lg:order-1" : ""}>
                <MediaGallery media={work.media} compact />
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
