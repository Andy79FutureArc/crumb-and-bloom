/**
 * Temporary Release A prototype catalogue mapping centralised product/category
 * constants with Stage 2 illustrative image assets.
 *
 * Replaced in Stage 7 by live verified Supabase catalogue queries.
 * All prices and unconfirmed categories remain marked [PLACEHOLDER] / [TBD].
 */

import { SECTION_ASSETS } from "@/lib/assets/manifest";
import {
  FEATURED_PRODUCTS,
  KITCHEN_CATEGORIES,
  type FeaturedProduct,
  type KitchenCategory,
} from "@/lib/constants";

export interface PrototypeCategoryItem extends KitchenCategory {
  imageSrc: string;
  imageAlt: string;
}

export interface PrototypeProductItem extends FeaturedProduct {
  imageSrc: string;
  imageAlt: string;
  isPlaceholder: true;
}

const KITCHEN_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  cookies: {
    src: SECTION_ASSETS.kitchen.cookies,
    alt: "Stack of golden-brown chocolate chip cookies (illustrative prototype)",
  },
  brownies: {
    src: SECTION_ASSETS.kitchen.brownies,
    alt: "Stacked fudgy dark chocolate brownies (illustrative prototype)",
  },
  bread: {
    src: SECTION_ASSETS.kitchen.bread,
    alt: "Artisan crusty sourdough boule with slices (illustrative prototype)",
  },
  cakes: {
    src: SECTION_ASSETS.seasonal.strawberryCreamCake,
    alt: "Layered cream cake with strawberries (illustrative placeholder)",
  },
  pastries: {
    src: SECTION_ASSETS.seasonal.pistachioCroissant,
    alt: "Flaky pistachio-crusted croissant (illustrative placeholder)",
  },
};

const PRODUCT_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  "croissant-placeholder": {
    src: SECTION_ASSETS.seasonal.pistachioCroissant,
    alt: "Flaky butter croissant (illustrative placeholder)",
  },
  "brownie-placeholder": {
    src: SECTION_ASSETS.bestsellers.brownie,
    alt: "Fudgy chocolate brownies (illustrative prototype)",
  },
  "cookie-placeholder": {
    src: SECTION_ASSETS.bestsellers.cookie,
    alt: "Chocolate chip cookies stack (illustrative prototype)",
  },
  "cake-placeholder": {
    src: SECTION_ASSETS.seasonal.strawberryCreamCake,
    alt: "Layered bakery cake (illustrative placeholder)",
  },
  "bread-placeholder": {
    src: SECTION_ASSETS.bestsellers.bread,
    alt: "Artisan sourdough loaf and slices (illustrative prototype)",
  },
};

export const PROTOTYPE_KITCHEN_CATEGORIES: readonly PrototypeCategoryItem[] =
  KITCHEN_CATEGORIES.map((category) => {
    const img = KITCHEN_IMAGE_MAP[category.id];
    return {
      ...category,
      imageSrc: img.src,
      imageAlt: img.alt,
    };
  });

export const PROTOTYPE_FEATURED_PRODUCTS: readonly PrototypeProductItem[] =
  FEATURED_PRODUCTS.map((product) => {
    const img = PRODUCT_IMAGE_MAP[product.id];
    return {
      ...product,
      imageSrc: img.src,
      imageAlt: img.alt,
      isPlaceholder: true,
    };
  });
