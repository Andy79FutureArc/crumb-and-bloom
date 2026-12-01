import Link from "next/link";
import { BRAND } from "@/lib/constants";

interface BrandMarkProps {
  href?: string;
  size?: "sm" | "md";
  tone?: "light" | "dark";
}

export function BrandMark({
  href = "/",
  size = "md",
  tone = "light",
}: BrandMarkProps) {
  const textColor = tone === "dark" ? "text-chocolate" : "text-warm-white";
  const subtextColor =
    tone === "dark" ? "text-chocolate/75" : "text-cream/80";

  const content = (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Diamond motif matching Hero & Footer mockups */}
      <svg
        width={size === "sm" ? 14 : 17}
        height={size === "sm" ? 14 : 17}
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${textColor}`}
      >
        <path
          d="M10 1L19 10L10 19L1 10L10 1Z"
          fill="currentColor"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display-editorial font-semibold tracking-tight ${textColor} ${
            size === "sm" ? "text-lg" : "text-[1.3rem] sm:text-[1.4rem]"
          }`}
        >
          Crumb <span className="text-[0.72em] font-normal italic">&amp;</span>{" "}
          Bloom
        </span>
        <span
          className={`mt-0.5 text-center font-sans text-[0.55rem] font-semibold tracking-[0.42em] ${subtextColor}`}
        >
          {BRAND.subtext}
        </span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
      aria-label={`${BRAND.name} ${BRAND.subtext} — Home`}
    >
      {content}
    </Link>
  );
}
