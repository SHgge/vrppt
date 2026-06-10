import { Facebook, Instagram, Youtube } from "lucide-react";
import { brand, footer, nav, siteMeta } from "../data/content";
import { scrollToId } from "../lib/smoothScroll";
import Logo from "./ui/Logo";

// Зөвхөн жинхэнэ линк бичсэн сошиалыг харуулна ("#" орлуулагчийг алгасна).
const socials = [
  { key: "facebook", label: "Facebook", href: siteMeta.social.facebook, Icon: Facebook },
  { key: "instagram", label: "Instagram", href: siteMeta.social.instagram, Icon: Instagram },
  { key: "youtube", label: "YouTube", href: siteMeta.social.youtube, Icon: Youtube },
].filter(({ href }) => href && href !== "#");

/**
 * Footer: brand block (logo, positioning, tagline, SINCE 2018), quick nav,
 * social links and copyright. Deep navy to close the page.
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-dark bg-ink text-white theme-dark">
      <div className="container-content py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Logo className="h-16 w-16" gradientId="ics-footer" />
            <div className="mt-3 text-xs font-semibold tracking-[0.16em] text-cyan-300">
              {brand.positioning}
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
              {footer.blurb}
            </p>
            <p className="mt-4 font-display text-sm font-semibold">
              <span className="text-gradient">{brand.tagline}</span>
            </p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer цэс">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
              {footer.menuHeading}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(item.id)}
                    className="text-sm text-white/70 transition-colors hover:text-cyan"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
              {footer.socialHeading}
            </h3>
            <div className="mt-4 flex gap-3">
              {socials.map(({ key, label, href, Icon }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-white/70 ring-1 ring-inset ring-white/10 transition-all hover:-translate-y-0.5 hover:bg-white/10 hover:text-cyan"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-xs font-semibold tracking-[0.16em] text-cyan ring-1 ring-inset ring-white/10">
              {brand.since}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-white/45">
          © {year} {footer.copyright}
        </div>
      </div>
    </footer>
  );
}
