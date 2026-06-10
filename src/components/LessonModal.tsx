import { useState } from "react";
import { GraduationCap, Cpu } from "lucide-react";
import { motion } from "framer-motion";
import type { Lesson } from "../data/content";
import { getIcon } from "../lib/icons";
import { accentStyles } from "../lib/accents";
import Modal from "./Modal";
import MediaGallery from "./media/MediaGallery";

/**
 * Detail view for a VR lesson in an accessible dark-glass modal. The icon
 * badge shares a `layoutId` with the card (morph in). Lesson photos/videos
 * render via MediaGallery; while its nested lightbox is open the modal's own
 * Escape/backdrop close is suspended.
 */
export default function LessonModal({
  lesson,
  open,
  onClose,
}: {
  lesson: Lesson | null;
  open: boolean;
  onClose: () => void;
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const a = lesson ? accentStyles[lesson.accent] : null;
  const Icon = lesson ? getIcon(lesson.icon) : null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabel={lesson?.title ?? "Хичээл"}
      disableClose={lightboxOpen}
    >
      {lesson && a && Icon && (
        <div
          data-lenis-prevent
          className="max-h-[85dvh] overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-navy-900/95 shadow-elev-3 backdrop-blur-2xl scroll-brand theme-dark"
        >
          {/* Header */}
          <div className="flex items-start gap-4 border-b border-white/10 p-6 sm:p-7">
            <motion.span
              layoutId={`lesson-badge-${lesson.title}`}
              className={`inline-grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${a.icon}`}
            >
              <Icon className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
            </motion.span>
            <div className="min-w-0 pr-6">
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${a.chip}`}
              >
                {lesson.subject}
              </span>
              <h3 className="mt-1.5 text-xl font-bold leading-snug text-white">
                {lesson.title}
              </h3>
            </div>
          </div>

          {/* Body */}
          <div className="space-y-5 p-6 sm:p-7">
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs font-medium text-mist">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                {lesson.level}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-1.5 text-xs font-medium text-mist">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                {lesson.tech}
              </span>
            </div>

            <p className="text-[15px] leading-relaxed text-mist">
              {lesson.detail}
            </p>

            {lesson.media?.length ? (
              <MediaGallery
                media={lesson.media}
                onLightboxChange={setLightboxOpen}
                compact
              />
            ) : null}
          </div>
        </div>
      )}
    </Modal>
  );
}
