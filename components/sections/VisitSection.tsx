import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { SECTION_ASSETS } from "@/lib/assets/manifest";
import { STORE_CONTACT, VISIT_COPY, VISIT_HIGHLIGHTS } from "@/lib/constants";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { VisitHighlightIcon } from "@/components/ui/BakeryIcons";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export function VisitSection() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-heading"
      className="bg-stage-visit bg-fixed-layer relative overflow-hidden px-4 py-20 text-chocolate sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left arched storefront concept photo with ScrollTrigger clip-path reveal */}
        <div className="lg:col-span-6">
          <MaskReveal shape="arch">
            <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-t-[10rem] rounded-b-3xl border border-gold/55 shadow-[0_28px_60px_-24px_rgba(67,39,30,0.4)]">
              <Image
                src={SECTION_ASSETS.visit.storefrontConcept}
                alt="Illustrative concept bakery storefront and counter — verified real photograph required before launch"
                fill
                sizes="(max-width: 1024px) 100vw, 576px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-chocolate-deep/60 via-transparent to-transparent"
              />
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-cream/35 bg-chocolate-deep/75 px-3.5 py-1 text-[11px] font-medium text-cream">
                {VISIT_COPY.imagePlaceholderLabel}
              </span>
            </div>
          </MaskReveal>
        </div>

        {/* Right store visit editorial copy + 3 highlight tiles + CTA (always accessible) */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-chocolate/80">
            <span className="h-px w-6 bg-chocolate/35" aria-hidden="true" />
            <span>{VISIT_COPY.eyebrow}</span>
          </div>

          <h2
            id="visit-heading"
            className="font-display-editorial mt-3 text-4xl font-semibold italic leading-[1.02] text-chocolate sm:text-5xl"
          >
            {VISIT_COPY.headlineLine1}
            <span className="block">{VISIT_COPY.headlineLine2}</span>
          </h2>

          <p className="mt-4 max-w-md text-base leading-relaxed text-chocolate/80">
            {VISIT_COPY.description}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {VISIT_HIGHLIGHTS.map((highlight) => (
              <GlassCard
                key={highlight.id}
                variant="cream"
                className="flex flex-col items-center justify-center rounded-2xl p-4 text-center"
              >
                <VisitHighlightIcon
                  icon={highlight.icon}
                  className="h-6 w-6 text-terracotta-deep"
                />
                <h3 className="font-display-editorial mt-2.5 text-base font-semibold text-chocolate">
                  {highlight.title}
                </h3>
                <p className="mt-1 text-xs text-chocolate/75">
                  {highlight.subtitle}
                </p>
              </GlassCard>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              href={VISIT_COPY.primaryCta.href}
              variant="cream-dark"
              size="lg"
            >
              <span>{VISIT_COPY.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              href={STORE_CONTACT.whatsappHref}
              variant="chocolate"
              size="md"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{STORE_CONTACT.whatsappLabel}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
