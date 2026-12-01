import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "cream" | "glass" | "chocolate" | "cream-dark";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  cream:
    "bg-cream text-chocolate shadow-[0_10px_28px_-10px_rgba(45,24,18,0.45)] hover:bg-warm-white",
  "cream-dark":
    "bg-chocolate text-cream shadow-[0_10px_28px_-10px_rgba(45,24,18,0.4)] hover:bg-chocolate-deep",
  glass:
    "border border-cream/55 bg-cream/10 text-cream hover:bg-cream/20",
  chocolate:
    "bg-terracotta-deep text-cream shadow-[0_8px_22px_-8px_rgba(45,24,18,0.45)] hover:bg-chocolate",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-2 text-xs font-semibold",
  md: "min-h-[44px] px-6 py-2.5 text-sm font-semibold",
  lg: "min-h-[48px] px-7 py-3 text-sm sm:text-base font-semibold",
};

const BASE_CLASSES =
  "cb-interactive-lift inline-flex items-center justify-center gap-2 rounded-full tracking-wide focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-cream disabled:pointer-events-none disabled:opacity-50";

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = CommonProps & {
  href: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

type NativeButtonProps = CommonProps & {
  href?: undefined;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const {
    variant = "cream",
    size = "md",
    className = "",
    children,
    ...rest
  } = props;

  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    void href;
    return (
      <Link href={props.href} className={classes} {...anchorRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonRest.type ?? "button"} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
