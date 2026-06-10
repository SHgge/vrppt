import { Suspense, lazy, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { type MediaItem } from "../../data/content";
import { cldConfigured, cldSrc } from "../../lib/cld";
import { staggerContainer } from "../../lib/motion";
import ImageTile from "./ImageTile";
import VideoTile from "./VideoTile";

// Code-split: the lightbox JS/CSS only load when a photo is first opened.
const PhotoLightbox = lazy(() => import("./PhotoLightbox"));

type ImageMedia = Extract<MediaItem, { kind: "image" }>;

const FEATURE = "sm:col-span-2 lg:col-span-2";

/**
 * Editorial bento gallery for a lesson's media. Tiles reveal in a staggered
 * clip-mask wipe as the group scrolls in. One feature tile per group (the
 * video, else the first image) leads; supporting photo tiles pack around it
 * with dense flow. Images open an accessible lightbox; videos play in place.
 */
export default function MediaGallery({
  media,
  onLightboxChange,
  compact = false,
}: {
  media: MediaItem[];
  onLightboxChange?: (open: boolean) => void;
  /** Narrow contexts (the lesson modal) use a simpler 2-col grid, not the
   *  full 4-col desktop bento. */
  compact?: boolean;
}) {
  const reduce = useReducedMotion();
  const images = media.filter((m): m is ImageMedia => m.kind === "image");
  const slides = images.map((im) => ({ src: cldSrc(im.publicId, 1600), alt: im.alt }));
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  if (media.length === 0) return null;

  const hasVideo = media.some((m) => m.kind === "video");

  const openAt = (publicId: string, btn: HTMLButtonElement) => {
    const i = images.findIndex((im) => im.publicId === publicId);
    setIndex(i < 0 ? 0 : i);
    triggerRef.current = btn;
    setOpen(true);
    onLightboxChange?.(true);
  };
  const close = () => {
    setOpen(false);
    onLightboxChange?.(false);
    triggerRef.current?.focus();
  };

  let imageSeen = 0;

  return (
    <motion.div
      className={`grid grid-cols-1 gap-3 [grid-auto-flow:dense] sm:grid-cols-2 sm:gap-4 theme-dark ${
        compact ? "" : "lg:grid-cols-4"
      }`}
      variants={reduce ? undefined : staggerContainer(0.08)}
      initial={reduce ? false : "hidden"}
      whileInView={reduce ? undefined : "show"}
      viewport={{ once: true, amount: 0.15 }}
    >
      {media.map((m, i) => {
        if (m.kind === "video") {
          return <VideoTile key={`v-${i}`} media={m} className={FEATURE} />;
        }
        // First image becomes the feature only when there is no video.
        const isFeature = !hasVideo && imageSeen === 0;
        imageSeen += 1;
        return (
          <ImageTile
            key={`i-${i}`}
            publicId={m.publicId}
            alt={m.alt}
            onOpen={(btn) => openAt(m.publicId, btn)}
            className={isFeature ? FEATURE : ""}
            aspect={isFeature ? "aspect-[16/10]" : "aspect-square"}
            sizes={
              isFeature
                ? "(min-width:1024px) 46vw, (min-width:640px) 96vw, 92vw"
                : "(min-width:1024px) 24vw, (min-width:640px) 48vw, 92vw"
            }
          />
        );
      })}

      {cldConfigured && open && (
        <Suspense fallback={null}>
          <PhotoLightbox
            open={open}
            index={index}
            slides={slides}
            onClose={close}
          />
        </Suspense>
      )}
    </motion.div>
  );
}
