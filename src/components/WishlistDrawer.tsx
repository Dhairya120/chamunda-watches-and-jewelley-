"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { LuxuryEmptyCrest, LuxurySideDrawer } from "./LuxurySideDrawer";
import { assetSrc } from "@/lib/assets";

export function WishlistDrawer() {
  const {
    wishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    toggleWishlist,
    addToCart,
    formatPrice,
    pricingMode,
  } = useStore();

  const closeWishlist = () => setIsWishlistOpen(false);
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <LuxurySideDrawer
      isOpen={isWishlistOpen}
      onClose={closeWishlist}
      ariaLabel="Saved Pieces"
      title="Saved Pieces"
      subtitle={`Curated Shortlist (${savedProducts.length})`}
      closeLabel="Close saved pieces"
      headerBadge={
        <Heart
          className={`w-4 h-4 text-gold-400 fill-gold-400/25 ${
            isWishlistOpen ? "animate-heart-luxury" : ""
          }`}
        />
      }
    >
      {savedProducts.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-5">
          <LuxuryEmptyCrest
            isOpen={isWishlistOpen}
            icon={
              <Heart
                className={`w-7 h-7 text-gold-600 fill-gold-500/15 ${
                  isWishlistOpen ? "animate-heart-luxury" : ""
                }`}
              />
            }
          />

          <div
            className={`space-y-1.5 max-w-xs transition-all duration-[550ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isWishlistOpen
                ? "opacity-100 translate-y-0 delay-200"
                : "opacity-0 translate-y-5 delay-0"
            }`}
          >
            <h3 className="font-serif text-2xl font-semibold text-obsidian-900">
              No saved items yet
            </h3>
            <p className="text-sm text-obsidian-500">
              Tap the heart icon on any silver chain, bracelet, or watch to compare pieces here.
            </p>
          </div>

          <Link
            href="/shop"
            onClick={closeWishlist}
            className={`btn-luxury-sheen inline-flex items-center gap-2 px-6 py-3 rounded-full bg-obsidian-900 text-ivory-50 text-xs tracking-[0.16em] uppercase font-medium border border-gold-500/45 hover:bg-obsidian-800 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-6px_rgba(204,159,58,0.35)] transition-all duration-[550ms] shadow-md ${
              isWishlistOpen
                ? "opacity-100 translate-y-0 delay-300"
                : "opacity-0 translate-y-5 delay-0"
            }`}
          >
            Browse Showroom Pieces <ArrowRight className="w-4 h-4 text-gold-400" />
          </Link>
        </div>
      ) : (
        savedProducts.map((product, index) => {
          const price =
            pricingMode === "wholesale"
              ? product.wholesalePriceInr
              : product.retailPriceInr;

          return (
            <div
              key={product.id}
              style={{
                transitionDelay: isWishlistOpen
                  ? `${Math.min(index, 5) * 70 + 130}ms`
                  : "0ms",
              }}
              className={`p-4 rounded-2xl bg-ivory-100/75 border border-ivory-300/80 flex gap-4 items-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-gold-500/45 hover:shadow-sm ${
                isWishlistOpen
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-4 scale-[0.97]"
              }`}
            >
              <Link
                href={`/product/${product.slug}`}
                onClick={closeWishlist}
                className="relative w-20 h-20 rounded-xl overflow-hidden border border-ivory-300 shrink-0 group"
              >
                <Image
                  src={assetSrc(product.images[0].src)}
                  alt={product.name}
                  fill
                  sizes="80px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="flex-1 min-w-0 space-y-1.5">
                <Link
                  href={`/product/${product.slug}`}
                  onClick={closeWishlist}
                  className="font-serif text-base font-semibold text-obsidian-900 block truncate hover:text-gold-700"
                >
                  {product.name}
                </Link>
                <p className="text-sm font-semibold text-obsidian-900">
                  {formatPrice(price)}
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, product.variants[0], 1);
                      closeWishlist();
                    }}
                    className="btn-luxury-sheen inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-obsidian-900 hover:bg-obsidian-950 text-ivory-50 text-[11px] uppercase tracking-wider font-medium border border-gold-500/35 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3 h-3 text-gold-400" />
                    Move to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id, product.name)}
                    className="p-1.5 text-obsidian-500 hover:text-red-700 transition-colors cursor-pointer"
                    aria-label="Remove from saved"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })
      )}
    </LuxurySideDrawer>
  );
}
