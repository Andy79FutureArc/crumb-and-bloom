import {
  Briefcase,
  Cake,
  Cookie,
  Croissant,
  Flame,
  Gift,
  HeartHandshake,
  MapPin,
  Sparkles,
  Store,
  Wheat,
} from "lucide-react";

export function BakeryItemIcon({
  icon,
  className = "h-6 w-6",
}: {
  icon: "cookie" | "croissant" | "bread" | "cake" | "brownie" | "cupcake";
  className?: string;
}) {
  switch (icon) {
    case "cookie":
      return <Cookie className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "croissant":
      return <Croissant className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "bread":
      return <Wheat className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "cake":
    case "cupcake":
      return <Cake className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "brownie":
      return <Sparkles className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function OccasionIcon({
  icon,
  className = "h-6 w-6",
}: {
  icon: "cake" | "rings" | "gift" | "briefcase";
  className?: string;
}) {
  switch (icon) {
    case "cake":
      return <Cake className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "rings":
      return <HeartHandshake className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "gift":
      return <Gift className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function VisitHighlightIcon({
  icon,
  className = "h-6 w-6",
}: {
  icon: "store" | "oven" | "pin";
  className?: string;
}) {
  switch (icon) {
    case "store":
      return <Store className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "oven":
      return <Flame className={className} strokeWidth={1.6} aria-hidden="true" />;
    case "pin":
      return <MapPin className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
}
