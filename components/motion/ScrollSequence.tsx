"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import {
  fetchFrameManifest,
  HERO_POSTER_PATHS,
  resolveFrameUrl,
  type FrameManifest,
  type FrameVariant,
} from "@/lib/assets/manifest";

interface ScrollSequenceProps {
  /** Mutable normalized scroll progress in [0, 1] */
  progressRef: React.RefObject<number>;
  /** Subscribe callback invoked externally whenever scroll progress updates */
  registerDrawTrigger: (fn: () => void) => () => void;
  reducedMotion: boolean;
  posterAlt?: string;
}

function subscribeMobileQuery(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia("(max-width: 767px)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getVariantSnapshot(): FrameVariant {
  if (typeof window === "undefined") return "desktop";
  return window.matchMedia("(max-width: 767px)").matches
    ? "mobile"
    : "desktop";
}

function getVariantServerSnapshot(): FrameVariant {
  return "desktop";
}

/**
 * Memory model: every frame's compressed bytes are fetched progressively and
 * kept as Blobs (bounded by manifest.totalBytes: ~37 MB desktop, ~15 MB mobile),
 * so scrubbing never waits on the network. Only a small LRU of decoded
 * ImageBitmaps is held (each 1080p bitmap is ~8 MB, 720p ~3.7 MB).
 */
const MAX_DECODED: Record<FrameVariant, number> = { desktop: 12, mobile: 10 };
const MAX_FETCHES: Record<FrameVariant, number> = { desktop: 6, mobile: 4 };
const DECODE_AHEAD = 3;
const MAX_DECODES = 4;

/** Indices ordered by distance from `center`, preferring the scroll direction on ties. */
function orderByDistance(center: number, count: number, dir: 1 | -1): number[] {
  const out = [center];
  for (let d = 1; out.length < count; d++) {
    for (const i of [center + d * dir, center - d * dir]) {
      if (i >= 0 && i < count) out.push(i);
    }
  }
  return out;
}

export function ScrollSequence({
  progressRef,
  registerDrawTrigger,
  reducedMotion,
  posterAlt = "Chocolate chip cookie suspended above a glass of milk",
}: ScrollSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const variant = useSyncExternalStore(
    subscribeMobileQuery,
    getVariantSnapshot,
    getVariantServerSnapshot,
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) canvas.style.opacity = "0";
    if (reducedMotion || !canvas) return;

    let cancelled = false;
    const controller = new AbortController();
    const maxDecoded = MAX_DECODED[variant];
    const maxFetches = MAX_FETCHES[variant];
    const ctx = canvas.getContext("2d", { alpha: false });

    let manifest: FrameManifest | null = null;
    let frameCount = 0;
    let blobs: (Blob | undefined)[] = [];
    const decoded = new Map<number, ImageBitmap>(); // insertion order = LRU order
    const decoding = new Set<number>();
    const fetching = new Set<number>();
    const failed = new Set<number>();
    let target = 0;
    let dir: 1 | -1 = 1;
    let lastDrawn = -1;
    let lastW = 0;
    let lastH = 0;

    const touch = (i: number) => {
      const bmp = decoded.get(i);
      if (bmp) {
        decoded.delete(i);
        decoded.set(i, bmp);
      }
      return bmp;
    };

    // Nearest decoded frame, preferring ones already scrolled past so playback never twitches backwards.
    const nearestDecoded = (): number => {
      if (decoded.has(target)) return target;
      let best = -1;
      let bestPassed = -1;
      for (const i of decoded.keys()) {
        if (best === -1 || Math.abs(i - target) < Math.abs(best - target)) best = i;
        if ((i - target) * dir < 0 && (bestPassed === -1 || Math.abs(i - target) < Math.abs(bestPassed - target))) bestPassed = i;
      }
      return bestPassed !== -1 ? bestPassed : best;
    };

    const draw = (force = false) => {
      const container = containerRef.current;
      if (!ctx || !container || cancelled) return;
      const index = nearestDecoded();
      // Never resize/clear the canvas without a frame to paint: keeps last frame or poster visible.
      if (index === -1) return;

      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, variant === "mobile" ? 1.5 : 2);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);
      const resized = w !== lastW || h !== lastH;
      if (!force && !resized) {
        if (index === lastDrawn) return;
        // Don't replace the current frame with one further from the target in the scroll direction.
        if (lastDrawn !== -1 && (index - lastDrawn) * dir < 0 && (target - lastDrawn) * dir >= 0) return;
      }
      if (resized) {
        canvas.width = w;
        canvas.height = h;
        lastW = w;
        lastH = h;
      }

      const bmp = touch(index)!;
      const scale = Math.max(w / bmp.width, h / bmp.height);
      const dw = bmp.width * scale;
      const dh = bmp.height * scale;
      // Keep cookie & milk glass (~63% horizontal) centered on portrait phones
      const portrait = h > w;
      ctx.drawImage(bmp, (w - dw) * (portrait ? 0.63 : 0.5), (h - dh) * (portrait ? 0.52 : 0.5), dw, dh);
      lastDrawn = index;
      canvas.style.opacity = "1";
    };

    const evict = () => {
      for (const [i, bmp] of decoded) {
        if (decoded.size <= maxDecoded) break;
        if (i === target) continue;
        decoded.delete(i);
        bmp.close();
      }
    };

    const decode = (i: number) => {
      const blob = blobs[i];
      if (!blob || decoded.has(i) || decoding.has(i)) return;
      if (i !== target && decoding.size >= MAX_DECODES) return;
      decoding.add(i);
      createImageBitmap(blob)
        .then((bmp) => {
          if (cancelled) return bmp.close();
          decoded.set(i, bmp);
          evict();
          if (Math.abs(i - target) < Math.abs(lastDrawn - target) || lastDrawn === -1) draw();
        })
        .catch(() => failed.add(i))
        .finally(() => decoding.delete(i));
    };

    const decodeAround = () => {
      decode(target);
      for (let k = 1; k <= DECODE_AHEAD; k++) {
        const i = target + k * dir;
        if (i >= 0 && i < frameCount) decode(i);
      }
    };

    const fetchFrame = (m: FrameManifest, i: number) => {
      fetching.add(i);
      fetch(resolveFrameUrl(variant, m, i), { signal: controller.signal })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.blob();
        })
        .then((blob) => {
          if (cancelled) return;
          blobs[i] = blob;
          if (Math.abs(i - target) <= DECODE_AHEAD) decodeAround();
        })
        .catch((err: Error) => {
          if (err.name !== "AbortError") failed.add(i);
        })
        .finally(() => {
          fetching.delete(i);
          pump();
        });
    };

    // Fetch the frames nearest the current target first; eventually fetches all.
    const pump = () => {
      const m = manifest;
      if (!m || cancelled || fetching.size >= maxFetches) return;
      for (const i of orderByDistance(target, frameCount, dir)) {
        if (fetching.size >= maxFetches) return;
        if (!blobs[i] && !fetching.has(i) && !failed.has(i)) fetchFrame(m, i);
      }
    };

    const sync = () => {
      if (!frameCount) return;
      const raw = progressRef.current ?? 0;
      const p = Number.isFinite(raw) ? Math.min(1, Math.max(0, raw)) : 0;
      const next = Math.round(p * (frameCount - 1));
      if (next !== target) dir = next > target ? 1 : -1;
      target = next;
      decodeAround();
      draw();
      pump();
    };

    const unregister = registerDrawTrigger(sync);
    const handleResize = () => draw(true);
    const ro = new ResizeObserver(handleResize);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("orientationchange", handleResize);

    fetchFrameManifest(variant, controller.signal)
      .then((m) => {
        if (cancelled) return;
        manifest = m;
        frameCount = m.frameCount;
        blobs = new Array(frameCount);
        sync();
      })
      .catch(() => {
        // Poster stays visible; canvas remains transparent.
      });

    return () => {
      cancelled = true;
      controller.abort();
      unregister();
      ro.disconnect();
      window.removeEventListener("orientationchange", handleResize);
      for (const bmp of decoded.values()) bmp.close();
      decoded.clear();
      blobs = [];
    };
  }, [variant, reducedMotion, progressRef, registerDrawTrigger]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="bg-stage-hero pointer-events-none fixed inset-0 overflow-hidden"
    >
      {/* Instant LCP poster rendered immediately before canvas frames decode */}
      <picture className="block h-full w-full">
        <source
          media="(max-width: 767px)"
          srcSet={HERO_POSTER_PATHS.mobile}
        />
        <img
          src={HERO_POSTER_PATHS.desktop}
          alt={posterAlt}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[63%_52%] md:object-center"
        />
      </picture>

      {/* Scrubbed HTML Canvas layered cleanly over poster once first frame draws */}
      {!reducedMotion ? (
        <canvas
          ref={canvasRef}
          style={{ opacity: 0 }}
          className="absolute inset-0 h-full w-full transition-opacity duration-200"
        />
      ) : null}

      {/* Editorial contrast scrims protecting left/mobile HTML copy & CTAs */}
      <div className="absolute inset-0 bg-gradient-to-b from-chocolate-deep/65 via-chocolate-deep/15 to-chocolate-deep/75 md:bg-gradient-to-r md:from-chocolate-deep/65 md:via-chocolate-deep/20 md:to-transparent" />
    </div>
  );
}
