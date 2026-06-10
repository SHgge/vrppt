import type { ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";

type Props = {
  id?: string;
  kicker?: string;
  title?: ReactNode;
  subtitle?: string;
  /** Centre the header block (default) or left-align it. */
  align?: "center" | "left";
  className?: string;
  /** Tailwind background utility for the whole band, e.g. "bg-white". */
  bg?: string;
  children: ReactNode;
};

/**
 * Reusable section shell: consistent vertical rhythm, centred content column
 * and an optional animated header (kicker + title + subtitle).
 */
export default function Section({
  id,
  kicker,
  title,
  subtitle,
  align = "center",
  className = "",
  bg = "",
  children,
}: Props) {
  const hasHeader = kicker || title || subtitle;

  return (
    <section
      id={id}
      className={`scroll-mt-[84px] py-20 sm:py-24 lg:py-28 ${bg} ${className}`}
    >
      <div className="container-content">
        {hasHeader && (
          <ScrollReveal
            className={`mb-12 max-w-2xl sm:mb-16 ${
              align === "center" ? "mx-auto text-center" : ""
            }`}
          >
            {kicker && <span className="kicker">{kicker}</span>}
            {title && (
              <h2 className="mt-4 text-[clamp(1.9rem,4.5vw,2.6rem)] font-bold leading-tight tracking-tight text-fg">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-4 text-base leading-relaxed text-mistdim sm:text-lg">
                {subtitle}
              </p>
            )}
          </ScrollReveal>
        )}
        {children}
      </div>
    </section>
  );
}
