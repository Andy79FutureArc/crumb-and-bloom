/**
 * Typed asset manifest loader, frame-path resolver, and runtime section asset
 * registry for Crumb & Bloom (Stage 2 Asset Pipeline).
 *
 * Per PRD.md Section 6.3 and 7.2:
 * - Never hardcode FPS, duration, frame count, or file numbering in UI/motion code.
 * - Always read frame sequences and dimensions from verified manifest metadata.
 */

export interface HeroSceneMilestone {
  id: string;
  frameIndex: number; // 0-based offset into frame sequence
  progress: number;
  observedState: string;
  prdTargetNote: string;
}

export interface FrameManifest {
  frameCount: number;
  width: number;
  height: number;
  fps: number;
  duration: number;
  filenamePattern: string;
  startIndex: number;
  format: "webp" | "png" | "jpg";
  source: string;
  sourceResolution: [number, number];
  totalBytes: number;
  sceneBoundaries?: HeroSceneMilestone[];
}

export type FrameVariant = "desktop" | "mobile";

export const HERO_POSTER_PATHS: Record<FrameVariant, string> = {
  desktop: "/images/hero/poster.webp",
  mobile: "/images/hero/poster-mobile.webp",
};

/**
 * Verified runtime asset paths prepared in Stage 2.
 * All photographic assets below are illustrative Release A prototype media;
 * replace with verified bakery photography before Stage 7 / Release B.
 */
export const SECTION_ASSETS = {
  brand: {
    logoSvg: "/brand/logo.svg",
  },
  kitchen: {
    cookies: "/images/kitchen/cookies.webp",
    brownies: "/images/kitchen/brownies.webp",
    bread: "/images/kitchen/bread.webp",
  },
  bestsellers: {
    cookie: "/images/bestsellers/chocolate-chip-cookie.webp",
    brownie: "/images/bestsellers/fudge-brownie.webp",
    bread: "/images/bestsellers/artisan-bread.webp",
  },
  journey: {
    ingredients: "/images/baking-journey/01-ingredients.webp",
    kneading: "/images/baking-journey/02-kneading.webp",
    baking: "/images/baking-journey/03-baking.webp",
    freshlyBaked: "/images/baking-journey/04-freshly-baked.webp",
  },
  customOrders: {
    celebrationCake: "/images/custom-orders/celebration-cake.webp",
  },
  seasonal: {
    strawberryCreamCake: "/images/seasonal/strawberry-cream-cake.webp",
    chocolateDelights: "/images/seasonal/chocolate-delights.webp",
    pistachioCroissant: "/images/seasonal/pistachio-croissant.webp",
    blueberryCheesecake: "/images/seasonal/blueberry-cheesecake.webp",
  },
  visit: {
    storefrontConcept: "/images/visit/storefront-concept.webp",
  },
} as const;

export function getManifestUrl(variant: FrameVariant): string {
  return `/frames/${variant}/manifest.json`;
}

/**
 * Formats a zero-based sequence offset (0 .. frameCount - 1) into the exact
 * public asset URL defined by `manifest.filenamePattern` and `manifest.startIndex`.
 */
export function resolveFrameUrl(
  variant: FrameVariant,
  manifest: Pick<FrameManifest, "filenamePattern" | "startIndex" | "frameCount">,
  zeroBasedIndex: number,
): string {
  const clamped = Math.max(
    0,
    Math.min(manifest.frameCount - 1, Math.round(zeroBasedIndex)),
  );
  const fileNumber = manifest.startIndex + clamped;

  const formatted = manifest.filenamePattern.replace(
    /\{index(?::0(\d+)d)?\}/,
    (_match, padWidth?: string) => {
      const width = padWidth ? Number.parseInt(padWidth, 10) : 0;
      return width > 0
        ? String(fileNumber).padStart(width, "0")
        : String(fileNumber);
    },
  );

  return `/frames/${variant}/${formatted}`;
}

export function isValidFrameManifest(data: unknown): data is FrameManifest {
  if (!data || typeof data !== "object") return false;
  const candidate = data as Record<string, unknown>;
  return (
    typeof candidate.frameCount === "number" &&
    candidate.frameCount > 0 &&
    typeof candidate.width === "number" &&
    candidate.width > 0 &&
    typeof candidate.height === "number" &&
    candidate.height > 0 &&
    typeof candidate.startIndex === "number" &&
    typeof candidate.filenamePattern === "string" &&
    candidate.filenamePattern.includes("{index")
  );
}

export async function fetchFrameManifest(
  variant: FrameVariant,
  signal?: AbortSignal,
): Promise<FrameManifest> {
  const res = await fetch(getManifestUrl(variant), {
    signal,
    cache: "force-cache",
  });
  if (!res.ok) {
    throw new Error(
      `Failed to load hero ${variant} frame manifest (${res.status})`,
    );
  }
  const parsed: unknown = await res.json();
  if (!isValidFrameManifest(parsed)) {
    throw new Error(`Invalid hero ${variant} frame manifest schema`);
  }
  return parsed;
}
