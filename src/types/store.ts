export type ProductCategory =
  | "Silver Chains"
  | "Luxury Watches"
  | "Bracelets & Kadas"
  | "Wholesale Lots";

export type PricingMode = "retail" | "wholesale";
export type CurrencyCode = "INR" | "USD";

export interface ProductGalleryImage {
  src: string;
  alt: string;
  caption: string;
  isClientPhoto?: boolean;
}

export interface ProductVariant {
  id: string;
  label: string;
  spec: string;
  priceDeltaInr: number;
  weightGrams?: number;
}

export interface WholesaleTier {
  minQty: number;
  label: string;
  discountPercent: number;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  badge?: string;
  isFlagship?: boolean;
  metalOrCase: string;
  purityOrMovement: string;
  claspOrStrap: string;
  origin: string;
  retailPriceInr: number;
  compareAtPriceInr?: number;
  minWholesaleQty: number;
  wholesalePriceInr: number;
  wholesaleTiers: WholesaleTier[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  shortDescription: string;
  description: string;
  highlights: string[];
  images: ProductGalleryImage[];
  variants: ProductVariant[];
}

export interface CartItem {
  cartKey: string;
  productId: string;
  slug: string;
  name: string;
  sku: string;
  image: string;
  variantId: string;
  variantLabel: string;
  unitRetailPriceInr: number;
  wholesaleTiers: WholesaleTier[];
  quantity: number;
}
