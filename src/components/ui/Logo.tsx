import { brand } from "../../data/content";
import { cldConfigured, cldSrc } from "../../lib/cld";

/** A bare path/URL is used as-is; anything else is a Cloudinary public ID. */
function resolveLogoSrc(src: string): string {
  if (src.startsWith("/") || src.startsWith("http")) return src;
  return cldConfigured ? cldSrc(src, 320) : src;
}

/**
 * The school logo. When `brand.logo` is set (a Cloudinary public ID or a path
 * like "/logo.png"), it renders the real logo on a white chip so the deep-blue
 * mark stays visible on the dark theme. Otherwise it falls back to a temporary
 * "ICS" gradient badge.
 */
export default function Logo({
  className = "h-10 w-10",
  gradientId = "ics-logo",
}: {
  className?: string;
  gradientId?: string;
}) {
  if (brand.logo) {
    return (
      <span
        className={`grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white p-1.5 shadow-sm ${className}`}
      >
        <img
          src={resolveLogoSrc(brand.logo)}
          alt={`${brand.name} лого`}
          loading="eager"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  // Fallback — temporary ICS badge until brand.logo is set.
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label={`${brand.shortName} лого`}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1A1464" />
          <stop offset="1" stopColor="#00BFFF" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${gradientId})`} />
      <text
        x="32"
        y="42"
        textAnchor="middle"
        fontFamily="Unbounded, system-ui, sans-serif"
        fontSize="25"
        fontWeight="800"
        fill="#FFFFFF"
        letterSpacing="-1"
      >
        {brand.shortName}
      </text>
    </svg>
  );
}
