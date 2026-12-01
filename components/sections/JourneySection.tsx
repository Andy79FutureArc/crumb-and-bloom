import Image from "next/image";
import { ArrowDown, ArrowRight, Mouse } from "lucide-react";
import { SECTION_ASSETS } from "@/lib/assets/manifest";
import { JOURNEY_COPY, JOURNEY_STAGES } from "@/lib/constants";
import { InfiniteMarquee } from "@/components/motion/InfiniteMarquee";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

const JOURNEY_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  "01": {
    src: SECTION_ASSETS.journey.ingredients,
    alt: "Sifted flour, golden wheat stalks, butter and sugar ingredients (illustrative prototype)",
  },
  "02": {
    src: SECTION_ASSETS.journey.kneading,
    alt: "Baker hands kneading golden brioche dough on floured wood (illustrative prototype)",
  },
  "03": {
    src: SECTION_ASSETS.journey.baking,
    alt: "Croissants and artisan loaves baking in a warm stone deck oven (illustrative prototype)",
  },
  "04": {
    src: SECTION_ASSETS.journey.freshlyBaked,
    alt: "Freshly baked sourdough loaf and chocolate-chip cookies cooling on a rack (illustrative prototype)",
  },
};

export function JourneySection() {
  const headerSlot = (
    <div className="max-w-xl">
      <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-cream/85">
        <span className="h-px w-8 bg-cream/60" aria-hidden="true" />
        <span>{JOURNEY_COPY.eyebrow}</span>
        <span className="h-px w-8 bg-cream/60" aria-hidden="true" />
      </div>

      <h2
        id="journey-heading"
        className="font-display-editorial mt-3 text-4xl font-semibold italic text-cream sm:text-5xl"
      >
        {JOURNEY_COPY.headline}
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-cream/85 sm:text-base">
        {JOURNEY_COPY.description}
      </p>

      <div className="mt-5">
        <Button href={JOURNEY_COPY.cta.href} variant="cream" size="md">
          <span>{JOURNEY_COPY.cta.label}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );

  const footerSlot = (
    <div className="flex flex-col items-center gap-3">
      {/* Decorative connecting line matching 04-journey.jpg */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-gold/80 to-transparent"
      />
      <a
        href="#custom-orders"
        className="cb-interactive-lift inline-flex flex-col items-center gap-1 text-xs font-medium tracking-wider text-cream/85 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
      >
        <Mouse className="h-4 w-4" aria-hidden="true" />
        <span>{JOURNEY_COPY.scrollCue}</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="bg-stage-journey bg-fixed-layer relative overflow-x-clip py-16 lg:py-24"
    >
      <div className="mx-auto mb-10 w-full max-w-7xl px-4 sm:px-8 lg:px-12">
        {headerSlot}
      </div>

      <InfiniteMarquee label="Our baking journey, four stages">
        {JOURNEY_STAGES.map((stage, idx) => {
          const media = JOURNEY_IMAGE_MAP[stage.number];
          const staggerClass =
            idx === 1
              ? "lg:translate-y-2"
              : idx === 2
                ? "lg:-translate-y-2"
                : idx === 3
                  ? "lg:translate-y-1"
                  : "";

          return (
            <div
              key={stage.number}
              className={`w-[82vw] max-w-[360px] shrink-0 sm:w-[370px] lg:w-[440px] lg:max-w-none ${staggerClass}`}
            >
              <GlassCard
                variant="lite"
                className="group relative flex h-full flex-col justify-between overflow-hidden p-4 sm:p-5"
              >
                <div className="relative overflow-hidden rounded-2xl border border-cream/20 bg-chocolate/30">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 640px) 82vw, 440px"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-chocolate-deep/75 via-transparent to-chocolate-deep/25" />
                  <span className="absolute left-3.5 top-3.5 inline-flex rounded-full border border-cream/45 bg-chocolate-deep/65 px-3 py-0.5 text-xs font-semibold text-cream">
                    {stage.number}
                  </span>
                </div>

                <div className="mt-4 px-1">
                  <h3 className="font-display-editorial text-2xl font-semibold italic text-cream sm:text-[1.65rem]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream/85">
                    {stage.description}
                  </p>
                </div>

                {/* Golden timeline node dot matching 04-journey.jpg */}
                <div
                  aria-hidden="true"
                  className="mt-4 flex items-center gap-2 px-1"
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_12px_rgba(213,161,93,0.9)]" />
                  <span className="h-px flex-1 bg-gradient-to-r from-gold/75 to-transparent" />
                </div>
              </GlassCard>
            </div>
          );
        })}
      </InfiniteMarquee>

      <div className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-8 lg:px-12">
        {footerSlot}
      </div>
    </section>
  );
}
