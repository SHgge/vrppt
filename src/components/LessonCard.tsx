import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ui, type Lesson, type MediaItem } from "../data/content";
import { getIcon } from "../lib/icons";
import { accentStyles } from "../lib/accents";
import { useTilt } from "../hooks/useTilt";
import ResponsiveImage from "./media/ResponsiveImage";

type ImageMedia = Extract<MediaItem, { kind: "image" }>;

/**
 * The card's photo preview: cross-fades through the lesson's images. On hover
 * (desktop, non-reduced-motion) it auto-cycles; dots let the user select an
 * image directly ("hover select"). A small badge marks lessons that have video.
 */
function CardMedia({
  images,
  hasVideo,
}: {
  images: ImageMedia[];
  hasVideo: boolean;
}) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const timer = useRef<number | undefined>(undefined);

  const stop = () => {
    if (timer.current) {
      window.clearInterval(timer.current);
      timer.current = undefined;
    }
  };
  const startCycle = () => {
    if (reduce || images.length < 2) return;
    stop();
    timer.current = window.setInterval(
      () => setActive((a) => (a + 1) % images.length),
      1400
    );
  };
  useEffect(() => stop, []);

  const current = images[active];

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-raised"
      onMouseEnter={startCycle}
      onMouseLeave={() => {
        stop();
        setActive(0);
      }}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={active}
          className="absolute inset-0"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.5 }}
        >
          <ResponsiveImage
            publicId={current.publicId}
            alt={current.alt}
            aspect="aspect-[16/10]"
            sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw"
            rounded="rounded-2xl"
          />
        </motion.div>
      </AnimatePresence>

      {/* legibility gradient */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />

      {hasVideo && (
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-base/70 px-2.5 py-1 text-[11px] font-semibold text-fg backdrop-blur">
          <Play className="h-3 w-3 fill-white" aria-hidden="true" />
          Видео
        </span>
      )}

      {/* select dots */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Зураг ${i + 1}`}
              aria-current={i === active}
              onMouseEnter={() => {
                stop();
                setActive(i);
              }}
              onFocus={() => {
                stop();
                setActive(i);
              }}
              onClick={(e) => {
                e.stopPropagation();
                setActive(i);
              }}
              className="group/dot grid place-items-center px-1.5 py-2.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === active
                    ? "w-5 bg-white"
                    : "w-1.5 bg-surface/50 group-hover/dot:bg-surface/80"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * VR-lesson card: a dark glass surface with a pointer-driven 3D tilt + cursor
 * glow. Shows a cross-fading photo preview of students using VR. Clicking the
 * card (or its title) opens the detail modal; the icon badge shares a
 * `layoutId` so it morphs into the modal.
 */
export default function LessonCard({
  lesson,
  onOpen,
}: {
  lesson: Lesson;
  onOpen: () => void;
}) {
  const Icon = getIcon(lesson.icon);
  const a = accentStyles[lesson.accent];
  const tilt = useTilt<HTMLDivElement>(7);

  const images = (lesson.media ?? []).filter(
    (m): m is ImageMedia => m.kind === "image"
  );
  const hasVideo = (lesson.media ?? []).some((m) => m.kind === "video");
  // Show the preview whenever the lesson has images. Before the cloud name is
  // set, ResponsiveImage shows labelled placeholders, so the hover/select swap
  // is still visible (captions change); real photos cross-fade once configured.
  const showPreview = images.length > 0;

  return (
    <div
      ref={tilt.ref}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      onClick={onOpen}
      style={{
        transform:
          "perspective(900px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))",
        transition:
          "transform 0.2s var(--ease-out-expo), box-shadow 0.3s ease",
      }}
      className="group lumi-border relative flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-line/10 bg-surface/[0.045] p-6 text-left shadow-elev-2 backdrop-blur-xl hover:shadow-glow-cyan"
    >
      {/* cursor-following glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: "var(--glow,0)",
          background: `radial-gradient(420px circle at var(--gx,50%) var(--gy,50%), ${a.glow}, transparent 60%)`,
        }}
      />

      {showPreview && (
        <div className="mb-5">
          <CardMedia images={images} hasVideo={hasVideo} />
        </div>
      )}

      <div className="mb-4 flex items-center justify-between">
        <motion.span
          layoutId={`lesson-badge-${lesson.title}`}
          className={`inline-grid h-12 w-12 place-items-center rounded-2xl ${a.icon}`}
        >
          <Icon className="h-6 w-6" strokeWidth={1.7} aria-hidden="true" />
        </motion.span>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${a.chip}`}>
          {lesson.subject}
        </span>
      </div>

      <h3 className="text-lg font-bold leading-snug text-fg">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          aria-label={`${lesson.title} — ${ui.lessonMore}`}
          className="relative z-[1] text-left"
        >
          {lesson.title}
        </button>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-mistdim">
        {lesson.short}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-line/10 pt-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-surface/5 px-2 py-1 text-[11px] font-medium text-mist">
            {lesson.level}
          </span>
          <span className="rounded-md bg-surface/5 px-2 py-1 text-[11px] font-medium text-mist">
            {lesson.tech}
          </span>
        </div>
        <span
          className={`inline-flex items-center gap-1 text-xs font-semibold ${a.text}`}
        >
          {ui.lessonMore}
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </div>
  );
}
