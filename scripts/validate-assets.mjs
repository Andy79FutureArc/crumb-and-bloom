import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function resolvePattern(pattern, index) {
  return pattern.replace(/\{index(?::0(\d+)d)?\}/, (_m, pad) => {
    const width = pad ? Number.parseInt(pad, 10) : 0;
    return width > 0 ? String(index).padStart(width, "0") : String(index);
  });
}

function validateFrameSequence(variant) {
  const dir = path.join(ROOT, "public", "frames", variant);
  const manifestPath = path.join(dir, "manifest.json");
  if (!fs.existsSync(manifestPath)) {
    throw new Error(`Missing manifest: ${manifestPath}`);
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const missing = [];
  let totalBytes = 0;

  for (let i = 0; i < manifest.frameCount; i++) {
    const fileIndex = manifest.startIndex + i;
    const filename = resolvePattern(manifest.filenamePattern, fileIndex);
    const fullPath = path.join(dir, filename);
    if (!fs.existsSync(fullPath)) {
      missing.push(filename);
    } else {
      totalBytes += fs.statSync(fullPath).size;
    }
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing ${missing.length} frame(s) in ${variant}: ${missing.slice(0, 5).join(", ")}`,
    );
  }

  if (totalBytes !== manifest.totalBytes) {
    throw new Error(
      `Byte mismatch in ${variant}: manifest=${manifest.totalBytes}, disk=${totalBytes}`,
    );
  }

  console.log(
    `[OK] frames/${variant}: ${manifest.frameCount} files (${manifest.width}x${manifest.height}, ${(totalBytes / (1024 * 1024)).toFixed(2)} MiB)`,
  );
}

const REQUIRED_RUNTIME_ASSETS = [
  "public/brand/logo.svg",
  "public/images/hero/poster.webp",
  "public/images/hero/poster-mobile.webp",
  "public/images/kitchen/cookies.webp",
  "public/images/kitchen/brownies.webp",
  "public/images/kitchen/bread.webp",
  "public/images/bestsellers/chocolate-chip-cookie.webp",
  "public/images/bestsellers/fudge-brownie.webp",
  "public/images/bestsellers/artisan-bread.webp",
  "public/images/baking-journey/01-ingredients.webp",
  "public/images/baking-journey/02-kneading.webp",
  "public/images/baking-journey/03-baking.webp",
  "public/images/baking-journey/04-freshly-baked.webp",
  "public/images/custom-orders/celebration-cake.webp",
  "public/images/seasonal/strawberry-cream-cake.webp",
  "public/images/seasonal/chocolate-delights.webp",
  "public/images/seasonal/pistachio-croissant.webp",
  "public/images/seasonal/blueberry-cheesecake.webp",
  "public/images/visit/storefront-concept.webp",
];

validateFrameSequence("desktop");
validateFrameSequence("mobile");

for (const relPath of REQUIRED_RUNTIME_ASSETS) {
  const fullPath = path.join(ROOT, relPath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing runtime asset: ${relPath}`);
  }
  const kb = (fs.statSync(fullPath).size / 1024).toFixed(1);
  console.log(`[OK] ${relPath} (${kb} KB)`);
}

console.log("All Stage 2 asset manifests and runtime assets validated.");
