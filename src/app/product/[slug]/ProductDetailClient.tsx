"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  Building2,
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { Product } from "@/types/store";
import { getTierUnitPriceInr, useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { assetSrc } from "@/lib/assets";

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    formatPrice,
    pricingMode,
  } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);

  const activeVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const baseUnitRetailInr = product.retailPriceInr + activeVariant.priceDeltaInr;
  const effectiveUnitInr = getTierUnitPriceInr(
    baseUnitRetailInr,
    qty,
    product.wholesaleTiers
  );
  const isTradeRate = effectiveUnitInr < baseUnitRetailInr;
  const activeImg = product.images[activeImageIdx] ?? product.images[0];
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="bg-ivory-50 min-h-screen pb-24">
      {/* Breadcrumb Bar */}
      <div className="border-b border-ivory-200 bg-ivory-100/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 text-xs text-obsidian-600">
          <div className="flex items-center gap-2 truncate">
            <Link href="/" className="hover:text-gold-600">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-obsidian-400 shrink-0" />
            <Link
              href={`/shop?category=${encodeURIComponent(product.category)}`}
              className="hover:text-gold-600"
            >
              {product.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-obsidian-400 shrink-0" />
            <span className="text-obsidian-900 font-medium truncate">{product.name}</span>
          </div>

          <Link
            href="/shop"
            className="hidden sm:inline-flex items-center gap-1.5 text-obsidian-800 hover:text-gold-600 font-medium shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
          </Link>
        </div>
      </div>

      {/* Main Product Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-28">
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-gold-500/35 bg-ivory-100 luxury-card-shadow">
              <Image
                src={assetSrc(activeImg.src)}
                alt={activeImg.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                preload
                fetchPriority="high"
                quality={85}
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 px-4 py-2.5 rounded-2xl bg-obsidian-950/80 backdrop-blur-md border border-gold-400/30 flex items-center justify-between text-xs text-ivory-50">
                <span>{activeImg.caption}</span>
                <span className="text-[10px] uppercase tracking-[0.15em] text-gold-300 font-semibold">
                  {activeImageIdx + 1} / {product.images.length}
                </span>
              </div>
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-6 gap-1.5 sm:gap-2.5">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View ${img.caption}`}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      activeImageIdx === idx
                        ? "border-gold-500 shadow-md scale-[1.03]"
                        : "border-ivory-300 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={assetSrc(img.src)}
                      alt={img.caption}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Specifications & Purchase Panel */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3 border-b border-ivory-200 pb-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-display text-[11px] tracking-[0.2em] uppercase text-gold-600 font-semibold">
                  {product.category}
                </span>
                <span className="text-obsidian-300">·</span>
                <span className="text-xs text-obsidian-500 font-medium">SKU {product.sku}</span>
                <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-obsidian-800">
                  <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-obsidian-950 leading-tight">
                {product.name}
              </h1>
              <p className="text-sm text-obsidian-600 font-medium">{product.subtitle}</p>
            </div>

            {/* Pricing Display */}
            <div className="p-5 rounded-2xl bg-ivory-100/80 border border-ivory-300 space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-bold text-obsidian-950">
                    {formatPrice(effectiveUnitInr)}
                  </span>
                  <span className="text-xs text-obsidian-500 uppercase tracking-wider">
                    per unit
                  </span>
                  {(isTradeRate || product.compareAtPriceInr) && (
                    <span className="text-sm text-obsidian-500 line-through">
                      {formatPrice(
                        isTradeRate
                          ? baseUnitRetailInr
                          : (product.compareAtPriceInr ?? baseUnitRetailInr)
                      )}
                    </span>
                  )}
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-900 text-ivory-50 text-[10px] tracking-[0.14em] uppercase font-semibold">
                  In Stock ({product.stockCount} Ready)
                </span>
              </div>
              <p className="text-xs text-emerald-900 font-medium">
                {isTradeRate
                  ? `Wholesale tier active for ${qty} pcs · Total ${formatPrice(effectiveUnitInr * qty)}`
                  : pricingMode === "wholesale"
                  ? `Wholesaler price starts at ${formatPrice(product.wholesalePriceInr)}/pc for ${product.minWholesaleQty}+ units`
                  : "Inclusive of insured pan-India packaging · Bulk trade rates available below"}
              </p>
            </div>

            <p className="text-sm sm:text-base text-obsidian-700 leading-relaxed">
              {product.description}
            </p>

            {/* Variant Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.16em] font-semibold text-obsidian-900">
                  Select Specification
                </span>
                <span className="text-obsidian-500">{activeVariant.spec}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {product.variants.map((variant, idx) => {
                  const selected = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`py-2.5 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                        selected
                          ? "bg-obsidian-900 text-ivory-50 border-gold-400 shadow-sm"
                          : "bg-ivory-100 text-obsidian-800 border-ivory-300 hover:border-gold-500"
                      }`}
                    >
                      <span className="block text-xs font-semibold">{variant.label}</span>
                      {variant.weightGrams && (
                        <span
                          className={`block text-[10px] mt-0.5 ${
                            selected ? "text-gold-300" : "text-obsidian-500"
                          }`}
                        >
                          ~{variant.weightGrams}g
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Wholesale Tier Table (Clickable!) */}
            <div className="rounded-2xl border border-gold-500/35 bg-ivory-100/60 overflow-hidden">
              <div className="px-4 py-3 bg-obsidian-900 text-ivory-50 flex items-center justify-between">
                <span className="text-xs tracking-[0.16em] uppercase font-semibold flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-gold-400" />
                  Wholesale Volume Pricing
                </span>
                <span className="text-[10px] text-gold-300 uppercase tracking-wider">
                  Click tier to select
                </span>
              </div>
              <div className="divide-y divide-ivory-200">
                {product.wholesaleTiers.map((tier) => {
                  const tierUnit = Math.round(
                    baseUnitRetailInr * (1 - tier.discountPercent / 100)
                  );
                  const activeTier = qty >= tier.minQty;
                  return (
                    <button
                      key={tier.minQty}
                      type="button"
                      onClick={() => setQty(tier.minQty)}
                      className={`w-full px-4 py-3 flex items-center justify-between text-left text-xs transition-colors cursor-pointer ${
                        activeTier
                          ? "bg-emerald-900/10 font-semibold text-obsidian-950"
                          : "hover:bg-ivory-200/50 text-obsidian-700"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-gold-600" />
                        {tier.label}
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="text-emerald-900 font-semibold">
                          Save {tier.discountPercent}%
                        </span>
                        <span className="font-bold text-obsidian-950">
                          {formatPrice(tierUnit)}/pc
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add to Bag */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <div className="inline-flex items-center justify-between sm:justify-center rounded-xl border border-ivory-300 bg-ivory-100 px-3 py-2">
                <button
                  type="button"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="p-2 text-obsidian-800 hover:text-obsidian-950 cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 text-sm font-bold text-obsidian-950 tabular-nums">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty(qty + 1)}
                  className="p-2 text-obsidian-800 hover:text-obsidian-950 cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product, activeVariant, qty)}
                className="btn-luxury-sheen flex-1 py-4 px-6 rounded-xl bg-obsidian-900 hover:bg-obsidian-950 text-ivory-50 text-xs tracking-[0.18em] uppercase font-semibold border border-gold-400/50 inline-flex items-center justify-center gap-2.5 shadow-lg transition-all cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-gold-400" />
                Add to Bag · {formatPrice(effectiveUnitInr * qty)}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label="Toggle wishlist"
                className={`p-4 rounded-xl border transition-colors cursor-pointer ${
                  wishlisted
                    ? "bg-obsidian-900 text-gold-400 border-gold-400"
                    : "bg-ivory-100 text-obsidian-800 border-ivory-300 hover:border-gold-500"
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? "fill-gold-400" : ""}`} />
              </button>
            </div>

            {/* Technical Specs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-ivory-200 text-xs">
              <div className="p-3.5 rounded-xl bg-ivory-100/70 border border-ivory-200">
                <p className="uppercase tracking-wider text-obsidian-500 text-[10px]">
                  Material / Case
                </p>
                <p className="font-semibold text-obsidian-900 mt-0.5">{product.metalOrCase}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-ivory-100/70 border border-ivory-200">
                <p className="uppercase tracking-wider text-obsidian-500 text-[10px]">
                  Purity / Caliber
                </p>
                <p className="font-semibold text-obsidian-900 mt-0.5">
                  {product.purityOrMovement}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-ivory-100/70 border border-ivory-200">
                <p className="uppercase tracking-wider text-obsidian-500 text-[10px]">
                  Clasp / Strap
                </p>
                <p className="font-semibold text-obsidian-900 mt-0.5">{product.claspOrStrap}</p>
              </div>
              <div className="p-3.5 rounded-xl bg-ivory-100/70 border border-ivory-200">
                <p className="uppercase tracking-wider text-obsidian-500 text-[10px]">
                  Origin &amp; Craft
                </p>
                <p className="font-semibold text-obsidian-900 mt-0.5">{product.origin}</p>
              </div>
            </div>

            {/* Highlights */}
            <ul className="space-y-2 pt-2">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-xs text-obsidian-700">
                  <Check className="w-4 h-4 text-emerald-900 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-6 pt-3 text-xs text-obsidian-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-gold-600" />
                Lifetime Re-Polishing Guarantee
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-gold-600" />
                Insured 24-Hour Dispatch
              </span>
            </div>
          </div>
        </div>

        {/* Related Pieces */}
        <div className="mt-24 pt-14 border-t border-ivory-200">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="font-display text-xs tracking-[0.2em] uppercase text-gold-600 font-semibold">
                Pair Your Collection
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian-950 mt-1">
                Complementary House Pieces
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs tracking-[0.16em] uppercase font-semibold text-obsidian-900 hover:text-gold-600"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
