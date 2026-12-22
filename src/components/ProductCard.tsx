"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Sparkles, Building2, Star } from "lucide-react";
import { Product } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { assetSrc } from "@/lib/assets";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const {
    pricingMode,
    addToCart,
    toggleWishlist,
    isWishlisted,
    formatPrice,
  } = useStore();

  const wishlisted = isWishlisted(product.id);
  const primaryImg = product.images[0];
  const hoverImg = product.images[1];
  const defaultVariant = product.variants[0];

  const displayPriceInr =
    pricingMode === "wholesale" ? product.wholesalePriceInr : product.retailPriceInr;

  const wholesaleQty =
    pricingMode === "wholesale" ? product.minWholesaleQty : 1;

  const marginPercent = Math.round(
    ((product.retailPriceInr - product.wholesalePriceInr) / product.retailPriceInr) * 100
  );

  return (
    <article className="h-full group relative flex flex-col bg-ivory-100/70 rounded-2xl border border-ivory-300/80 overflow-hidden luxury-card-shadow hover:luxury-card-shadow-hover hover:border-gold-400/80 hover:-translate-y-1 transition-all duration-500">
      {/* Image Frame */}
      <div className="relative aspect-square shrink-0 overflow-hidden bg-ivory-200">
        <Link href={`/product/${product.slug}`} className="block relative w-full h-full">
          <Image
            src={assetSrc(primaryImg.src)}
            alt={primaryImg.alt}
            fill
            sizes="(max-width: 640px) 84vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover transition-all duration-700 group-hover:scale-105 ${
              hoverImg ? "group-hover:opacity-0" : ""
            }`}
          />
          {hoverImg && (
            <Image
              src={assetSrc(hoverImg.src)}
              alt={hoverImg.alt}
              fill
              sizes="(max-width: 640px) 84vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover opacity-0 transition-all duration-700 scale-105 group-hover:opacity-100 group-hover:scale-100"
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          {product.badge && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ivory-50/92 backdrop-blur-sm border border-gold-500/45 text-[10px] tracking-[0.14em] uppercase font-semibold text-obsidian-900 shadow-sm">
              <Sparkles className="w-2.5 h-2.5 text-gold-600" />
              {product.badge}
            </span>
          )}
          {pricingMode === "wholesale" && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-900/95 text-ivory-50 border border-gold-400/40 text-[10px] tracking-[0.12em] uppercase font-medium shadow-sm">
              <Building2 className="w-2.5 h-2.5 text-gold-300" />
              Save {marginPercent}% · MOQ {product.minWholesaleQty}
            </span>
          )}
        </div>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={wishlisted ? "Remove from wishlist" : "Save to wishlist"}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer ${
            wishlisted
              ? "bg-obsidian-900 text-gold-400 border-gold-400"
              : "bg-ivory-50/88 text-obsidian-900 border-ivory-300 hover:border-gold-500 hover:text-gold-600"
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? "fill-gold-400" : ""}`} />
        </button>

        {/* Quick Add Overlay (Desktop Hover) */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden lg:flex gap-2">
          <button
            type="button"
            onClick={() => addToCart(product, defaultVariant, wholesaleQty)}
            className="btn-luxury-sheen flex-1 py-2.5 px-4 rounded-xl bg-obsidian-900/95 hover:bg-obsidian-950 text-ivory-50 text-xs tracking-[0.14em] uppercase font-medium border border-gold-500/45 backdrop-blur-md inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-gold-400" />
            {pricingMode === "wholesale"
              ? `Add Lot (${wholesaleQty} pcs)`
              : "Quick Add to Bag"}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[10px] tracking-[0.18em] uppercase text-gold-600 font-semibold">
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-obsidian-700 font-medium">
              <Star className="w-3 h-3 fill-gold-500 text-gold-500" />
              {product.rating.toFixed(1)}
              <span className="text-obsidian-500">({product.reviewCount})</span>
            </span>
          </div>

          <Link href={`/product/${product.slug}`} className="block group/title">
            <h3 className="font-serif text-xl sm:text-[22px] leading-snug font-semibold text-obsidian-900 group-hover/title:text-gold-700 transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-obsidian-500 line-clamp-1">{product.subtitle}</p>
        </div>

        <div className="space-y-3 pt-2 border-t border-ivory-200">
          {/* Variant chips */}
          <div className="flex flex-wrap gap-1.5">
            {product.variants.slice(0, 3).map((v) => (
              <span
                key={v.id}
                className="px-2 py-0.5 rounded bg-ivory-50 border border-ivory-300 text-[10px] text-obsidian-700 font-medium"
              >
                {v.label}
              </span>
            ))}
            {product.variants.length > 3 && (
              <span className="px-2 py-0.5 rounded bg-ivory-50 border border-ivory-300 text-[10px] text-obsidian-500">
                +{product.variants.length - 3} more
              </span>
            )}
          </div>

          {/* Pricing & Mobile CTA */}
          <div className="flex items-end justify-between gap-2">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-semibold text-obsidian-900 tracking-tight">
                  {formatPrice(displayPriceInr)}
                </span>
                {pricingMode === "retail" && product.compareAtPriceInr && (
                  <span className="text-xs text-obsidian-500 line-through">
                    {formatPrice(product.compareAtPriceInr)}
                  </span>
                )}
                {pricingMode === "wholesale" && (
                  <span className="text-xs text-obsidian-500 line-through">
                    {formatPrice(product.retailPriceInr)}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-emerald-900 font-medium mt-0.5">
                {pricingMode === "wholesale"
                  ? `Trade rate/pc · Min ${product.minWholesaleQty} pcs`
                  : `Wholesale from ${formatPrice(product.wholesalePriceInr)}/pc`}
              </p>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product, defaultVariant, wholesaleQty)}
              className="lg:hidden p-2.5 rounded-xl bg-obsidian-900 text-gold-400 border border-gold-500/40 cursor-pointer shrink-0 active:scale-95 transition-transform"
              aria-label={`Add ${product.name} to bag`}
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
