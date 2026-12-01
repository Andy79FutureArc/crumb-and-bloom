import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";
import { SECTION_ASSETS } from "@/lib/assets/manifest";
import { SEASONAL_COPY, SEASONAL_TILES } from "@/lib/constants";
import { MaskReveal } from "@/components/motion/MaskReveal";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export function SeasonalSection() {
  const [featured, wide, squareA, squareB] = SEASONAL_TILES;

  return (
    <section
      id="seasonal"
      aria-labelledby="seasonal-heading"
      className="bg-stage-seasonal bg-fixed-layer relative overflow-hidden px-4 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Subtle Vanilla Cream radial highlight balancing warm tones (PRD 5 S06) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-cream/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Centered header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-cream/85">
            <span className="h-px w-8 bg-cream/50" aria-hidden="true" />
            <span>{SEASONAL_COPY.eyebrow}</span>
            <span className="h-px w-8 bg-cream/50" aria-hidden="true" />
          </div>

          <h2
            id="seasonal-heading"
            className="font-display-editorial mt-3 text-4xl font-semibold italic text-cream sm:text-5xl"
          >
            {SEASONAL_COPY.headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-cream/85 sm:text-base">
            {SEASONAL_COPY.description}
          </p>
        </div>

        {/* True asymmetric CSS Grid bento matching 06-seasonal.jpg */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 lg:gap-5">
          {/* Left large tile spanning two rows */}
          <MaskReveal
            delay={0}
            className="md:col-span-2 lg:col-span-6 lg:row-span-2"
          >
            <GlassCard
              variant="blur"
              className="group relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden p-6 sm:p-8 lg:min-h-[480px]"
            >
              <Image
                src={SECTION_ASSETS.seasonal.strawberryCreamCake}
                alt="Strawberry cream cake (illustrative seasonal placeholder)"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-chocolate-deep/85 via-chocolate-deep/45 to-transparent"
              />

              <div className="relative z-10 max-w-xs">
                {featured.badge ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/40 bg-chocolate-deep/65 px-3 py-1 text-xs font-medium text-cream">
                    <Leaf className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>{featured.badge}</span>
                  </span>
                ) : null}

                <h3 className="font-display-editorial mt-5 text-3xl font-semibold italic leading-tight text-cream sm:text-4xl">
                  {featured.title}
                </h3>

                {featured.description ? (
                  <p className="mt-3 text-sm leading-relaxed text-cream/90">
                    {featured.description}
                  </p>
                ) : null}

                {featured.ctaLabel ? (
                  <div className="mt-6">
                    <Button href={featured.href} variant="cream" size="md">
                      <span>{featured.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                ) : null}
              </div>

              <div className="relative z-10 mt-6 flex items-end justify-end">
                <span className="rounded-full border border-cream/30 bg-chocolate-deep/65 px-3 py-1 text-[11px] text-cream/85">
                  [PLACEHOLDER] Seasonal Preview
                </span>
              </div>
            </GlassCard>
          </MaskReveal>

          {/* Top-right wide tile */}
          <MaskReveal delay={0.1} className="md:col-span-2 lg:col-span-6">
            <Link
              href={wide.href}
              className="group block h-full rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
            >
              <GlassCard
                variant="lite"
                className="relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden p-6 sm:p-7"
              >
                <Image
                  src={SECTION_ASSETS.seasonal.chocolateDelights}
                  alt="Dark chocolate fudge brownies (illustrative seasonal placeholder)"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-chocolate-deep/85 via-chocolate-deep/50 to-transparent"
                />

                <div className="relative z-10 max-w-xs">
                  <h3 className="font-display-editorial text-2xl font-semibold italic text-cream sm:text-3xl">
                    {wide.title}
                  </h3>
                  {wide.description ? (
                    <p className="mt-2 text-sm leading-relaxed text-cream/90">
                      {wide.description}
                    </p>
                  ) : null}
                </div>

                <div className="relative z-10 mt-5 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/45 bg-chocolate-deep/45 text-cream transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-chocolate-deep/65 px-2.5 py-0.5 text-[11px] text-cream/85">
                    [PLACEHOLDER]
                  </span>
                </div>
              </GlassCard>
            </Link>
          </MaskReveal>

          {/* Bottom-right two square tiles */}
          {[
            {
              tile: squareA,
              img: SECTION_ASSETS.seasonal.pistachioCroissant,
              alt: "Pistachio croissant (illustrative seasonal placeholder)",
              delay: 0.18,
            },
            {
              tile: squareB,
              img: SECTION_ASSETS.seasonal.blueberryCheesecake,
              alt: "Blueberry cheesecake slice (illustrative seasonal placeholder)",
              delay: 0.26,
            },
          ].map(({ tile, img, alt, delay }) => (
            <MaskReveal key={tile.id} delay={delay} className="lg:col-span-3">
              <Link
                href={tile.href}
                className="group block h-full rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
              >
                <GlassCard
                  variant="lite"
                  className="relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden p-5 sm:p-6"
                >
                  <Image
                    src={img}
                    alt={alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-chocolate-deep/80 via-chocolate-deep/30 to-chocolate-deep/70"
                  />

                  <div className="relative z-10">
                    <h3 className="font-display-editorial text-xl font-semibold italic leading-snug text-cream sm:text-2xl">
                      {tile.title}
                    </h3>
                    <span className="mt-1 inline-block text-[11px] text-cream/85">
                      [PLACEHOLDER]
                    </span>
                  </div>

                  <div className="relative z-10 mt-6 flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/45 bg-chocolate-deep/45 text-cream transition-transform duration-200 group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </GlassCard>
              </Link>
            </MaskReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
