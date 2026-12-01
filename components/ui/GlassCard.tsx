import type { HTMLAttributes, ReactNode } from "react";

type GlassVariant = "blur" | "lite" | "cream";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * "blur" applies CSS backdrop-filter; use sparingly so <= 4 blurred panels
   * are visible in the viewport at once. Defaults to "lite".
   */
  variant?: GlassVariant;
  children: ReactNode;
}

const GLASS_VARIANT_CLASS: Record<GlassVariant, string> = {
  blur: "glass-panel-blur",
  lite: "glass-panel-lite",
  cream: "glass-panel-cream",
};

export function GlassCard({
  variant = "lite",
  className = "",
  children,
  ...rest
}: GlassCardProps) {
  return (
    <div
      className={`rounded-3xl ${GLASS_VARIANT_CLASS[variant]} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}
