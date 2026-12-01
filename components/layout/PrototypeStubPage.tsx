import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Footer } from "@/components/layout/Footer";

interface PrototypeStubPageProps {
  eyebrow: string;
  title: string;
  description: string;
  plannedStage: string;
}

export function PrototypeStubPage({
  eyebrow,
  title,
  description,
  plannedStage,
}: PrototypeStubPageProps) {
  return (
    <>
      <main className="bg-stage-hero flex flex-1 items-center justify-center px-4 pb-20 pt-32 sm:px-8">
        <GlassCard variant="blur" className="w-full max-w-2xl p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cream/80">
            {eyebrow}
          </p>
          <h1 className="font-display-editorial mt-3 text-4xl font-semibold italic text-cream sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-cream/85">
            {description}
          </p>
          <div className="mt-6 rounded-2xl border border-cream/25 bg-chocolate/35 px-4 py-3 text-xs text-cream/85">
            <strong>Foundation Prototype Notice:</strong> {plannedStage}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/" variant="cream" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Button>
          </div>
        </GlassCard>
      </main>
      <Footer />
    </>
  );
}
