import { MessageCircle, Phone, MapPin } from "lucide-react";
import { contact } from "../data/content";
import ScrollReveal from "./ScrollReveal";
import Button from "./ui/Button";

/**
 * Contact CTA: a bold brand-gradient panel inviting parents to reach out via
 * Messenger or phone. The address sits below as supporting info.
 */
export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-[84px] py-20 sm:py-24 lg:py-28">
      <div className="container-content">
        <ScrollReveal className="lumi-border relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-navy-850 via-[#161159] to-ink px-6 py-12 text-center shadow-elev-3 sm:px-12 sm:py-16 theme-dark">
          {/* ambient glow */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-cyan/20 blur-3xl" />
            <div className="absolute -left-10 bottom-0 h-56 w-56 rounded-full bg-teal/15 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
              {contact.kicker}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {contact.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              {contact.text}
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
              <Button
                size="lg"
                variant="primary"
                magnetic
                href={contact.primaryCta.href}
                external
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                {contact.primaryCta.label}
              </Button>
              <Button size="lg" variant="light" href={contact.phone.href}>
                <Phone className="h-5 w-5" aria-hidden="true" />
                {contact.phone.label}
              </Button>
            </div>

            <p className="mt-7 inline-flex items-center gap-2 text-sm text-white/55">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {contact.address}
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
