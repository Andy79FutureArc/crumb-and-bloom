import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BRAND, FOOTER_COPY, STORE_CONTACT } from "@/lib/constants";
import { KineticText } from "@/components/motion/KineticText";
import { BrandMark } from "@/components/ui/BrandMark";
import { GlassCard } from "@/components/ui/GlassCard";

export function Footer() {
  return (
    <footer
      id="footer"
      aria-labelledby="footer-heading"
      className="bg-stage-footer bg-fixed-layer relative overflow-hidden text-cream"
    >
      {/* Top Stay in Touch editorial band (Newsletter excluded per PRD 3.3 until approved) */}
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-20 text-center sm:px-8 sm:pt-24">
        <div className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-cream/85">
          <span className="h-px w-8 bg-cream/50" aria-hidden="true" />
          <span>{FOOTER_COPY.stayInTouchEyebrow}</span>
          <span className="h-px w-8 bg-cream/50" aria-hidden="true" />
        </div>

        <h2
          id="footer-heading"
          className="font-display-editorial mt-3 text-4xl font-semibold italic leading-[1.02] text-cream sm:text-5xl"
        >
          {FOOTER_COPY.stayInTouchHeadlineLine1}
          <span className="block">{FOOTER_COPY.stayInTouchHeadlineLine2}</span>
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-cream/80 sm:text-base">
          {FOOTER_COPY.stayInTouchDescription}
        </p>

        {/* Non-collecting preview pill honoring M08 composition & PRD 3.3 opt-in rule */}
        <div className="mx-auto mt-7 max-w-lg">
          <GlassCard
            variant="blur"
            className="flex flex-col items-center justify-between gap-3 rounded-full px-5 py-3 sm:flex-row"
          >
            <span className="inline-flex items-center gap-2 text-xs text-cream/85">
              <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{FOOTER_COPY.newsletterStatusLabel}</span>
            </span>
            <Link
              href="/visit"
              className="cb-interactive-lift inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-full bg-cream px-5 text-xs font-semibold text-chocolate hover:bg-warm-white focus-visible:outline-2 focus-visible:outline-cream"
            >
              Visit / Contact
            </Link>
          </GlassCard>
        </div>
      </div>

      {/* Luminous golden wave separator */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-gold/80 to-transparent"
      />

      {/* Stationary navigation & verified/placeholder store details */}
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandMark href="/" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/80">
              {BRAND.description}
            </p>
            <p className="mt-2 text-xs italic text-gold/90">{BRAND.tagline}</p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display-editorial text-lg font-semibold italic text-cream">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-cream/80">
              {FOOTER_COPY.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-0.5 hover:text-cream focus-visible:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display-editorial text-lg font-semibold italic text-cream">
              Customer Care
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-cream/80">
              {FOOTER_COPY.customerCareLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-0.5 hover:text-cream focus-visible:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display-editorial text-lg font-semibold italic text-cream">
              Visit Our Bakery
            </h3>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-cream/80">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{STORE_CONTACT.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{STORE_CONTACT.hours}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{STORE_CONTACT.phone}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display-editorial text-lg font-semibold italic text-cream">
              Follow Us
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {STORE_CONTACT.socialLinks.map((social) => (
                <Link
                  key={social.platform}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-cream/30 px-3 text-xs text-cream/85 hover:bg-cream/10"
                >
                  {social.platform}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Kinetic tagline marquee (with Pause toggle) + oversized Crumb & Bloom wordmark */}
        <KineticText tagline={BRAND.tagline} />

        <div className="py-6 text-center text-xs text-cream/70">
          © {BRAND.copyrightYear} {BRAND.legalName}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
