import { ZoomIn } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { ui } from "../../data/content";
import { clipReveal, noMotion } from "../../lib/motion";
import ResponsiveImage from "./ResponsiveImage";

type Props = {
  publicId: string;
  alt: string;
  /** Receives the clicked button so the lightbox can restore focus on close. */
  onOpen: (trigger: HTMLButtonElement) => void;
  /** Bento grid span classes. */
  className?: string;
  aspect?: string;
  sizes?: string;
};

/**
 * A gallery photo tile: lifts and glows on hover while the image gently scales
 * inside the clipped frame; a gradient scrim, the caption and a glass zoom chip
 * slide up. Reveals with a clip-mask wipe as the group scrolls in. Opens the
 * lightbox on click.
 */
export default function ImageTile({
  publicId,
  alt,
  onOpen,
  className = "",
  aspect = "aspect-square",
  sizes = "(min-width:1024px) 24vw, (min-width:640px) 48vw, 92vw",
}: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.button
      type="button"
      onClick={(e) => onOpen(e.currentTarget)}
      variants={reduce ? noMotion : clipReveal}
      aria-label={`${alt} — ${ui.zoom}`}
      className={`group lumi-border relative overflow-hidden rounded-2xl border border-white/10 bg-navy-850 shadow-elev-2 transition-[transform,box-shadow] duration-300 will-change-transform hover:-translate-y-1 hover:shadow-glow-cyan ${className}`}
    >
      <ResponsiveImage
        publicId={publicId}
        alt={alt}
        aspect={aspect}
        sizes={sizes}
        rounded="rounded-2xl"
        imgClassName="group-hover:scale-[1.06]"
      />

      {/* scrim — fades in on hover, keeps caption legible (AA) */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* caption + zoom chip slide up */}
      <span className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 items-end justify-between gap-2 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        <span className="line-clamp-2 text-left text-xs font-medium leading-snug text-white/90">
          {alt}
        </span>
        <span className="glass-strong inline-grid h-8 w-8 shrink-0 place-items-center rounded-full text-cyan-300">
          <ZoomIn className="h-4 w-4" aria-hidden="true" />
        </span>
      </span>
    </motion.button>
  );
}
