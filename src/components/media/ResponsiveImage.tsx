import { useState } from "react";
import { ImageIcon } from "lucide-react";
import { cldConfigured, cldLqip, cldSrc, cldSrcSet } from "../../lib/cld";

type Props = {
  /** Cloudinary public ID. */
  publicId: string;
  alt: string;
  /** Tailwind aspect utility, e.g. "aspect-[4/3]" / "aspect-square". */
  aspect?: string;
  sizes?: string;
  className?: string;
  /** Extra classes on the sharp <img> (e.g. group-hover:scale-105). */
  imgClassName?: string;
  rounded?: string;
};

/**
 * Responsive Cloudinary image: srcset (AVIF/WebP via f_auto) + a fixed
 * aspect-ratio box (no layout shift, CLS ≈ 0) + a blurred LQIP that fades to
 * the sharp image on load. Degrades to a clean branded placeholder when the
 * cloud name is not set yet or the image fails to load.
 */
export default function ResponsiveImage({
  publicId,
  alt,
  aspect = "aspect-[4/3]",
  sizes = "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw",
  className = "",
  imgClassName = "",
  rounded = "rounded-xl",
}: Props) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!cldConfigured || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex ${aspect} w-full flex-col items-center justify-center gap-2 overflow-hidden border border-white/10 bg-gradient-to-br from-white/[0.05] to-cyan/[0.07] text-mistdim ${rounded} ${className}`}
      >
        <ImageIcon className="h-7 w-7" strokeWidth={1.5} aria-hidden="true" />
        <span className="px-3 text-center text-xs font-medium">{alt}</span>
      </div>
    );
  }

  return (
    <div
      className={`relative ${aspect} w-full overflow-hidden bg-navy-850 ${rounded} ${className}`}
    >
      {/* Blur-up LQIP */}
      <img
        src={cldLqip(publicId)}
        alt=""
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full scale-110 object-cover blur-xl transition-opacity duration-700 ${
          loaded ? "opacity-0" : "opacity-100"
        }`}
      />
      {/* Sharp responsive image */}
      <img
        src={cldSrc(publicId, 1080)}
        srcSet={cldSrcSet(publicId)}
        sizes={sizes}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out ${
          loaded ? "opacity-100" : "opacity-0"
        } ${imgClassName}`}
      />
    </div>
  );
}
