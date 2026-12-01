import { BESTSELLERS_COPY } from "@/lib/constants";
import { PROTOTYPE_FEATURED_PRODUCTS } from "@/lib/data/mockCatalogue";
import { CoverflowCarousel } from "@/components/motion/CoverflowCarousel";

export function BestsellersSection() {
  return (
    <section
      id="bestsellers"
      aria-labelledby="bestsellers-heading"
      className="bg-stage-bestsellers bg-fixed-layer relative overflow-hidden px-4 py-20 text-chocolate sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Centered section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.26em] text-chocolate/80">
            <span className="h-px w-8 bg-chocolate/35" aria-hidden="true" />
            <span>{BESTSELLERS_COPY.eyebrow}</span>
            <span className="h-px w-8 bg-chocolate/35" aria-hidden="true" />
          </div>

          <h2
            id="bestsellers-heading"
            className="font-display-editorial mt-3 text-4xl font-semibold italic text-chocolate sm:text-5xl"
          >
            {BESTSELLERS_COPY.headline}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-chocolate/80 sm:text-base">
            {BESTSELLERS_COPY.description}
          </p>
        </div>

        {/* Interactive 3D Coverflow Carousel */}
        <CoverflowCarousel items={PROTOTYPE_FEATURED_PRODUCTS} initialIndex={2} />
      </div>
    </section>
  );
}
