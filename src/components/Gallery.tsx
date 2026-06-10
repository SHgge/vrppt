import { galleryMeta, lessons, studentMedia, ui } from "../data/content";
import Section from "./Section";
import ScrollReveal from "./ScrollReveal";
import MediaGallery from "./media/MediaGallery";

/**
 * Public gallery: per-lesson media in an editorial bento mosaic, grouped by
 * lesson and sourced from each lesson's `media` (content.ts). Each group has an
 * accented header + meta line; tiles reveal in a staggered wipe inside
 * MediaGallery. `data-nosnippet` keeps student media out of search snippets.
 */
export default function Gallery() {
  const lessonsWithMedia = lessons.filter((l) => l.media && l.media.length > 0);
  const nosnippet = studentMedia.noindexImages ? { "data-nosnippet": "" } : {};

  return (
    <Section
      id="gallery"
      kicker={galleryMeta.kicker}
      title={galleryMeta.title}
      subtitle={galleryMeta.subtitle}
    >
      {lessonsWithMedia.length === 0 ? (
        <p className="text-center text-sm text-mistdim">{ui.galleryEmptyNote}</p>
      ) : (
        <div className="space-y-14 sm:space-y-16" {...nosnippet}>
          {lessonsWithMedia.map((lesson) => {
            const m = lesson.media ?? [];
            const imgCount = m.filter((x) => x.kind === "image").length;
            const vidCount = m.filter((x) => x.kind === "video").length;
            const meta = [
              imgCount > 0 ? `${imgCount} зураг` : null,
              vidCount > 0 ? `${vidCount} видео` : null,
            ]
              .filter(Boolean)
              .join(" · ");

            return (
              <div key={lesson.title}>
                <ScrollReveal as="div" className="mb-5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-gradient font-display text-xl font-bold tracking-tight sm:text-2xl">
                      {lesson.subject}
                    </h3>
                    <span className="text-sm font-medium text-mist sm:text-base">
                      {lesson.title}
                    </span>
                  </div>
                  {meta && (
                    <div className="mt-2 flex items-center gap-2 text-xs font-medium text-mistdim">
                      <span className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" />
                      {meta}
                    </div>
                  )}
                </ScrollReveal>

                <MediaGallery media={m} />
              </div>
            );
          })}
        </div>
      )}
    </Section>
  );
}
