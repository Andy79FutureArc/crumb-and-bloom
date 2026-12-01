/**
 * Centralised brand, navigation, copy, and placeholder product constants
 * for Crumb & Bloom Bakery (Stage 1 Foundation).
 *
 * Rules per PRD.md:
 * - Unverified business facts, prices, addresses, hours, and illustrative
 *   mockup products are explicitly marked [PLACEHOLDER] or [TBD].
 * - Do not publish unverified mockup claims as confirmed live facts.
 */

export const BRAND = {
  name: "Crumb & Bloom",
  subtext: "BAKERY",
  tagline: "Freshly baked. Happily shared.", // Proposed tagline [TBD]
  legalName: "Crumb & Bloom Bakery [TBD]",
  copyrightYear: "2026",
  description:
    "[PLACEHOLDER] Handcrafted cookies, breads, brownies and seasonal bakes made fresh daily.",
  fontStatus:
    "Fraunces display serif configured as [TBD] fallback pending Recoleta licensing.",
} as const;

export const PALETTE = {
  terracotta: "#B96550",
  blush: "#E8B6AD",
  vanillaCream: "#FFF5E8",
  chocolate: "#43271E",
  goldenCrust: "#D5A15D",
  warmWhite: "#FFFDF9",
} as const;

export interface NavItem {
  label: string;
  href: string;
  anchor?: string;
}

export const NAV_LINKS: readonly NavItem[] = [
  { label: "Home", href: "/", anchor: "#hero" },
  { label: "Shop", href: "/shop", anchor: "#bestsellers" },
  { label: "Custom Orders", href: "/custom-orders", anchor: "#custom-orders" },
  { label: "Our Story", href: "/our-story", anchor: "#journey" },
  { label: "Visit Us", href: "/visit", anchor: "#visit" },
] as const;

export const STORE_CONTACT = {
  address: "[PLACEHOLDER] Bakery street address [TBD]",
  hours: "[PLACEHOLDER] Opening hours [TBD]",
  phone: "[PLACEHOLDER] Contact phone [TBD]",
  whatsappLabel: "[PLACEHOLDER] WhatsApp enquiry [TBD]",
  whatsappHref: "/visit",
  directionsHref: "/visit",
  socialLinks: [
    { label: "Instagram [TBD]", platform: "instagram", href: "#footer" },
    { label: "YouTube [TBD]", platform: "youtube", href: "#footer" },
    { label: "Pinterest [TBD]", platform: "pinterest", href: "#footer" },
    { label: "LinkedIn [TBD]", platform: "linkedin", href: "#footer" },
  ],
} as const;

export const HERO_COPY = {
  eyebrow: "FRESHLY BAKED",
  headlineLine1: "Flourish",
  headlineLine2: "Everyday",
  description:
    "[PLACEHOLDER] Cookies, breads, brownies and more, crafted for everyday sharing.",
  primaryCta: { label: "Order Now", href: "/shop" },
  secondaryCta: { label: "Explore Menu", href: "#kitchen" },
  scrollCue: "Scroll to Explore",
  stepCount: 5,
} as const;

export interface KitchenCategory {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: "cookie" | "croissant" | "bread" | "cake" | "brownie";
  confirmed: boolean;
  featured?: boolean;
  badge?: string;
}

export const KITCHEN_COPY = {
  eyebrow: "EXPLORE OUR KITCHEN",
  headlineLine1: "From Our Oven",
  headlineLine2: "to Your Table",
  description:
    "[PLACEHOLDER] Freshly baked treats made with honest ingredients and care.",
} as const;

export const KITCHEN_CATEGORIES: readonly KitchenCategory[] = [
  {
    id: "cookies",
    title: "Cookies",
    description:
      "[PLACEHOLDER] Classic favourites with rich, buttery flavours.",
    href: "/shop?category=cookies",
    icon: "cookie",
    confirmed: true,
    featured: true,
  },
  {
    id: "brownies",
    title: "Brownies",
    description: "[PLACEHOLDER] Fudgy, rich and deeply chocolatey.",
    href: "/shop?category=brownies",
    icon: "brownie",
    confirmed: true,
  },
  {
    id: "bread",
    title: "Bread",
    description: "[PLACEHOLDER] Artisan loaves with a wholesome touch.",
    href: "/shop?category=bread",
    icon: "bread",
    confirmed: true,
  },
  {
    id: "cakes",
    title: "Cakes",
    description: "[PLACEHOLDER] Illustrative category pending confirmation [TBD].",
    href: "/shop?category=cakes",
    icon: "cake",
    confirmed: false,
    badge: "[PLACEHOLDER]",
  },
  {
    id: "pastries",
    title: "Pastries",
    description: "[PLACEHOLDER] Illustrative category pending confirmation [TBD].",
    href: "/shop?category=pastries",
    icon: "croissant",
    confirmed: false,
    badge: "[PLACEHOLDER]",
  },
] as const;

export interface FeaturedProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  priceDisplay: string;
  unitDisplay: string;
  badge?: string;
  icon: "cookie" | "croissant" | "brownie" | "cake" | "bread";
  isCenterpiece?: boolean;
}

export const BESTSELLERS_COPY = {
  eyebrow: "FEATURED SELECTION",
  headline: "Customer Favourites",
  description:
    "[PLACEHOLDER] Editorial featured bakes prepared fresh — verified catalogue and pricing in Stage 7.",
  ctaLabel: "Add to Cart",
  dotCount: 3,
} as const;

export const FEATURED_PRODUCTS: readonly FeaturedProduct[] = [
  {
    id: "croissant-placeholder",
    slug: "butter-croissant-placeholder",
    name: "Croissant",
    category: "Pastries [TBD]",
    shortDescription: "[PLACEHOLDER] Flaky layered bake.",
    priceDisplay: "[PLACEHOLDER]",
    unitDisplay: "/ piece",
    icon: "croissant",
  },
  {
    id: "brownie-placeholder",
    slug: "fudge-brownie-placeholder",
    name: "Brownie",
    category: "Brownies",
    shortDescription: "[PLACEHOLDER] Rich, fudgy and chocolatey.",
    priceDisplay: "[PLACEHOLDER]",
    unitDisplay: "/ pack",
    icon: "brownie",
  },
  {
    id: "cookie-placeholder",
    slug: "chocolate-chip-cookie-placeholder",
    name: "Chocolate Chip Cookie",
    category: "Cookies",
    shortDescription:
      "[PLACEHOLDER] A timeless classic with melt-in-your-mouth chocolate.",
    priceDisplay: "[PLACEHOLDER] Price",
    unitDisplay: "/ pack",
    badge: "Editorial Pick [PLACEHOLDER]",
    icon: "cookie",
    isCenterpiece: true,
  },
  {
    id: "cake-placeholder",
    slug: "chocolate-cake-placeholder",
    name: "Chocolate Cake",
    category: "Cakes [TBD]",
    shortDescription: "[PLACEHOLDER] Rich celebration slice.",
    priceDisplay: "[PLACEHOLDER]",
    unitDisplay: "/ slice",
    icon: "cake",
  },
  {
    id: "bread-placeholder",
    slug: "artisan-bread-placeholder",
    name: "Artisan Bread",
    category: "Bread",
    shortDescription: "[PLACEHOLDER] Soft inside, crusty outside.",
    priceDisplay: "[PLACEHOLDER]",
    unitDisplay: "/ loaf",
    icon: "bread",
  },
] as const;

export interface JourneyStage {
  number: string;
  title: string;
  description: string;
}

export const JOURNEY_COPY = {
  eyebrow: "OUR BAKING JOURNEY",
  headline: "From Flour to Flavour",
  description:
    "[PLACEHOLDER] Follow our baking journey — from selected ingredients to oven-fresh creations [TBD].",
  cta: { label: "Our Story", href: "/our-story" },
  scrollCue: "Scroll to Explore",
} as const;

export const JOURNEY_STAGES: readonly JourneyStage[] = [
  {
    number: "01",
    title: "Ingredients",
    description:
      "[PLACEHOLDER] Selected flour, butter and verified kitchen staples [TBD].",
  },
  {
    number: "02",
    title: "Kneading",
    description:
      "[PLACEHOLDER] Bringing ingredients together to build texture and structure [TBD].",
  },
  {
    number: "03",
    title: "Baking",
    description:
      "[PLACEHOLDER] Controlled oven heat transforming dough to golden bakes [TBD].",
  },
  {
    number: "04",
    title: "Freshly Baked",
    description:
      "[PLACEHOLDER] Warm from the oven, packed for pickup or local delivery [TBD].",
  },
] as const;

export interface CustomOccasion {
  id: string;
  label: string;
  icon: "cake" | "rings" | "gift" | "briefcase";
}

export interface CustomCategoryItem {
  id: string;
  label: string;
  href: string;
  icon: "cake" | "cookie" | "cupcake";
}

export const CUSTOM_ORDERS_COPY = {
  eyebrow: "CUSTOM ORDERS",
  headlineLine1: "Bakes for",
  headlineLine2: "Every Occasion",
  description:
    "[PLACEHOLDER] Personalized cakes, cookies and desserts for your special moments [TBD].",
  primaryCta: { label: "Place a Custom Order", href: "/custom-orders" },
  centerpieceLabel: "[PLACEHOLDER] Celebration Cake Visual (Stage 2/5)",
} as const;

export const CUSTOM_OCCASIONS: readonly CustomOccasion[] = [
  { id: "birthday", label: "Birthday", icon: "cake" },
  { id: "anniversary", label: "Anniversary", icon: "rings" },
  { id: "celebration", label: "Celebration", icon: "gift" },
  { id: "corporate", label: "Corporate", icon: "briefcase" },
] as const;

export const CUSTOM_CATEGORIES: readonly CustomCategoryItem[] = [
  {
    id: "cake-designs",
    label: "Cake Designs",
    href: "/custom-orders?category=cake-designs",
    icon: "cake",
  },
  {
    id: "custom-cookies",
    label: "Custom Cookies",
    href: "/custom-orders?category=custom-cookies",
    icon: "cookie",
  },
  {
    id: "party-desserts",
    label: "Party Desserts",
    href: "/custom-orders?category=party-desserts",
    icon: "cupcake",
  },
] as const;

export interface SeasonalTile {
  id: string;
  slot: "featured" | "wide" | "square-a" | "square-b";
  badge?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  href: string;
}

export const SEASONAL_COPY = {
  eyebrow: "SEASONAL SPECIALS",
  headline: "Limited Time Delights",
  description:
    "[PLACEHOLDER] Illustrative seasonal showcase — hides or updates from verified collections in Stage 7.",
} as const;

export const SEASONAL_TILES: readonly SeasonalTile[] = [
  {
    id: "strawberry-cream-cake",
    slot: "featured",
    badge: "Seasonal Highlight [PLACEHOLDER]",
    title: "Strawberry Cream Cake",
    description:
      "[PLACEHOLDER] Illustrative seasonal preview pending live catalogue confirmation.",
    ctaLabel: "Explore Collection",
    href: "/shop?collection=seasonal",
  },
  {
    id: "chocolate-delights",
    slot: "wide",
    title: "Chocolate Delights",
    description:
      "[PLACEHOLDER] Illustrative rich chocolate selection [TBD].",
    href: "/shop?category=brownies",
  },
  {
    id: "pistachio-croissant",
    slot: "square-a",
    title: "Pistachio Croissant",
    href: "/shop?collection=seasonal",
  },
  {
    id: "blueberry-cheesecake",
    slot: "square-b",
    title: "Blueberry Cheesecake",
    href: "/shop?collection=seasonal",
  },
] as const;

export interface VisitHighlight {
  id: string;
  title: string;
  subtitle: string;
  icon: "store" | "oven" | "pin";
}

export const VISIT_COPY = {
  eyebrow: "VISIT OUR BAKERY",
  headlineLine1: "Experience",
  headlineLine2: "the Sweet Life",
  description:
    "[PLACEHOLDER] Visit our bakery counter for fresh daily bakes, pickup orders and custom enquiries [TBD].",
  primaryCta: { label: "Plan Your Visit", href: "/visit" },
  imagePlaceholderLabel:
    "[PLACEHOLDER] Verified Bakery Storefront Photo Required (Stage 2/7)",
} as const;

export const VISIT_HIGHLIGHTS: readonly VisitHighlight[] = [
  {
    id: "counter",
    title: "Bakery Counter",
    subtitle: "[PLACEHOLDER] Daily pickup",
    icon: "store",
  },
  {
    id: "fresh",
    title: "Freshly Baked",
    subtitle: "[PLACEHOLDER] Small batches",
    icon: "oven",
  },
  {
    id: "location",
    title: "Our Location",
    subtitle: "[PLACEHOLDER] Address [TBD]",
    icon: "pin",
  },
] as const;

export const FOOTER_COPY = {
  stayInTouchEyebrow: "STAY IN TOUCH",
  stayInTouchHeadlineLine1: "Sweet Updates",
  stayInTouchHeadlineLine2: "Just for You",
  stayInTouchDescription:
    "[PLACEHOLDER] Seasonal menu updates and custom baking notices. Newsletter signup is [TBD — Pending Approval].",
  newsletterStatusLabel:
    "Newsletter signup [TBD — Pending Approval] • Use Visit Us / WhatsApp for enquiries",
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: "Custom Orders", href: "/custom-orders" },
    { label: "Our Story", href: "/our-story" },
    { label: "Visit Us", href: "/visit" },
  ],
  customerCareLinks: [
    { label: "Delivery Policy [TBD]", href: "/policies/delivery" },
    { label: "Returns & Refunds [TBD]", href: "/policies/refunds" },
    { label: "Privacy Policy [TBD]", href: "/policies/privacy" },
    { label: "Terms of Service [TBD]", href: "/policies/terms" },
  ],
} as const;
