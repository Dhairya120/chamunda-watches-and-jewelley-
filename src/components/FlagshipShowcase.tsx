"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ShoppingBag,
  Sparkles,
  ShieldCheck,
  Scale,
  ArrowRight,
  Building2,
  Truck,
  Award,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { getTierUnitPriceInr, useStore } from "@/context/StoreContext";
import { assetSrc } from "@/lib/assets";

export function FlagshipShowcase() {
  const flagship = PRODUCTS[0];
  const { addToCart, formatPrice, pricingMode } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(2); // 22" Signature default
  const [qty, setQty] = useState(pricingMode === "wholesale" ? 10 : 1);

  const activeImg = flagship.images[activeImageIdx];
  const selectedVariant = flagship.variants[selectedVariantIdx];
  const retailUnit = flagship.retailPriceInr + selectedVariant.priceDeltaInr;
  const effectiveUnit = getTierUnitPriceInr(retailUnit, qty, flagship.wholesaleTiers);
  const isDiscounted = effectiveUnit < retailUnit;

  return (
    <section className="py-14 sm:py-16 bg-ivory-100/75 border-y border-ivory-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="font-display text-xs tracking-[0.24em] uppercase text-gold-600 font-semibold flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              Signature Studio Spotlight
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-obsidian-950 leading-tight">
              The Faceted 925 Silver Chain
            </h2>
          </div>
          <Link
            href={`/product/${flagship.slug}`}
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase font-semibold text-obsidian-900 hover:text-gold-600 transition-colors"
          >
            View Full Specification <ArrowRight className="w-4 h-4 text-gold-600" />
          </Link>
        </div>

        {/* Uniform Equal-Height Two-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* Left: Gallery scales smoothly to exact height of the right card */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 rounded-3xl overflow-hidden border border-gold-500/40 bg-ivory-50 luxury-card-shadow">
              <Image
                src={assetSrc(activeImg.src)}
                alt={activeImg.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                quality={85}
                className="object-cover transition-all duration-500"
              />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 px-4 py-2 rounded-2xl bg-ivory-50/92 backdrop-blur-md border border-gold-500/40 text-obsidian-900 shadow-sm">
                <span className="text-xs font-semibold tracking-wide">
                  {activeImg.caption}
                </span>
                <span className="text-[10px] tracking-[0.15em] uppercase text-gold-700 font-bold">
                  {activeImageIdx + 1} / {flagship.images.length}
                </span>
              </div>
            </div>

            {/* 6 Clean Thumbnails */}
            <div className="grid grid-cols-6 gap-1.5 sm:gap-2.5 shrink-0">
              {flagship.images.map((img, idx) => {
                const active = activeImageIdx === idx;
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative aspect-square rounded-xl overflow-hidden border transition-all cursor-pointer ${
                      active
                        ? "border-gold-500 ring-2 ring-gold-400/60 shadow-md"
                        : "border-ivory-300 opacity-75 hover:opacity-100 hover:border-gold-400"
                    }`}
                    aria-label={`View ${img.caption}`}
                  >
                    <Image
                      src={assetSrc(img.src)}
                      alt={img.caption}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Tightly Spaced, Balanced Configurator Card */}
          <div className="lg:col-span-6 bg-ivory-50 rounded-3xl border border-ivory-300 p-6 sm:p-7 luxury-card-shadow flex flex-col justify-center gap-5">
            {/* Top Header & Clean Concise Copy */}
            <div className="space-y-2.5 pb-4 border-b border-ivory-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-[10px] tracking-[0.18em] uppercase text-emerald-900 font-bold px-3 py-1 rounded-full bg-ivory-100 border border-emerald-900/20">
                  SKU {flagship.sku} · In Stock
                </span>
                <span className="text-xs text-obsidian-600 font-medium">
                  ★ {flagship.rating} ({flagship.reviewCount} Verified)
                </span>
              </div>

              <p className="text-sm text-obsidian-700 leading-relaxed">
                Hand-textured diamond-cut cross-hatched oval links finished with a traditional
                S-hook clasp and anti-tarnish rhodium luster.
              </p>

              {/* Price & Weight Row */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div>
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl font-bold text-obsidian-950 tracking-tight">
                      {formatPrice(effectiveUnit)}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-obsidian-500 font-medium">
                      per chain
                    </span>
                    {isDiscounted && (
                      <span className="text-sm text-obsidian-500 line-through">
                        {formatPrice(retailUnit)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-emerald-900 font-medium mt-0.5">
                    {isDiscounted
                      ? `Wholesale tier active · ${qty} pcs (${formatPrice(effectiveUnit * qty)} total)`
                      : `Wholesale rates from ${formatPrice(flagship.wholesalePriceInr)}/pc`}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ivory-100 border border-ivory-300 text-xs text-obsidian-800 font-medium">
                  <Scale className="w-3.5 h-3.5 text-gold-600" />
                  ~{selectedVariant.weightGrams}g · 925 Silver
                </div>
              </div>
            </div>

            {/* Chain Length Selector */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="uppercase tracking-[0.16em] font-semibold text-obsidian-900">
                  Chain Length
                </span>
                <span className="text-obsidian-500">{selectedVariant.spec}</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {flagship.variants.map((variant, idx) => {
                  const active = selectedVariantIdx === idx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`py-2.5 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                        active
                          ? "bg-obsidian-900 text-ivory-50 border-gold-400 shadow-sm"
                          : "bg-ivory-100/75 text-obsidian-800 border-ivory-300 hover:border-gold-500"
                      }`}
                    >
                      <span className="block text-xs font-semibold">{variant.label}</span>
                      <span
                        className={`block text-[10px] mt-0.5 ${
                          active ? "text-gold-300" : "text-obsidian-500"
                        }`}
                      >
                        ~{variant.weightGrams}g
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Tier Selector (Unified Obsidian + Gold Active State) */}
            <div className="space-y-2.5">
              <span className="uppercase tracking-[0.16em] text-[11px] font-semibold text-obsidian-900 flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-gold-600" />
                Order Quantity
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { count: 1, tag: "1 Piece", sub: "Retail Gift Box" },
                  { count: 5, tag: "5 Pieces", sub: "Save 14% Lot" },
                  { count: 10, tag: "10 Pieces", sub: "Save 22% Lot" },
                  { count: 25, tag: "25 Pieces", sub: "Save 29% Lot" },
                ].map((tier) => {
                  const active = qty === tier.count;
                  return (
                    <button
                      key={tier.count}
                      type="button"
                      onClick={() => setQty(tier.count)}
                      className={`py-2.5 px-3 rounded-xl border text-center transition-all cursor-pointer ${
                        active
                          ? "bg-obsidian-900 text-ivory-50 border-gold-400 shadow-sm"
                          : "bg-ivory-100/75 text-obsidian-800 border-ivory-300 hover:border-gold-500"
                      }`}
                    >
                      <span className="block text-xs font-semibold">{tier.tag}</span>
                      <span
                        className={`block text-[10px] mt-0.5 ${
                          active ? "text-gold-300" : "text-obsidian-500"
                        }`}
                      >
                        {tier.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Action Buttons + Minimal 3-Point Trust Strip */}
            <div className="space-y-3.5 pt-2">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(flagship, selectedVariant, qty)}
                  className="btn-luxury-sheen flex-1 py-3.5 px-6 rounded-xl bg-obsidian-900 hover:bg-obsidian-950 text-ivory-50 text-xs tracking-[0.16em] uppercase font-semibold border border-gold-400/50 inline-flex items-center justify-center gap-2 transition-all shadow-md hover:-translate-y-0.5 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 text-gold-400" />
                  Add {qty} {qty === 1 ? "Chain" : "Chains"} · {formatPrice(effectiveUnit * qty)}
                </button>
                <Link
                  href={`/product/${flagship.slug}`}
                  className="py-3.5 px-6 rounded-xl bg-ivory-100 hover:bg-ivory-200 text-obsidian-900 text-xs tracking-[0.15em] uppercase font-semibold border border-ivory-300 inline-flex items-center justify-center transition-colors shrink-0"
                >
                  Full Details
                </Link>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-ivory-200 text-[11px] text-obsidian-600">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-gold-600" />
                  BIS 925 Hallmarked
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-gold-600" />
                  S-Hook Heritage Clasp
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-gold-600" />
                  Insured Dispatch
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
