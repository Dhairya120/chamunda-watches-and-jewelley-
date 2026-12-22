"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Sparkles, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { LuxuryEmptyCrest, LuxurySideDrawer } from "./LuxurySideDrawer";
import { assetSrc } from "@/lib/assets";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    getEffectiveUnitPriceInr,
    cartEffectiveSubtotalInr,
    cartSavingsInr,
    formatPrice,
  } = useStore();

  const closeBag = () => setIsCartOpen(false);

  const footerContent =
    cart.length > 0 ? (
      <div
        className={`p-6 border-t border-ivory-200 bg-ivory-100/95 space-y-4 transition-all duration-[550ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isCartOpen
            ? "opacity-100 translate-y-0 delay-200"
            : "opacity-0 translate-y-6 delay-0"
        }`}
      >
        {cartSavingsInr > 0 && (
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-900 text-ivory-50 text-xs shadow-sm">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-gold-300" />
              Wholesale Volume Tier Savings
            </span>
            <span className="font-semibold text-gold-300">
              -{formatPrice(cartSavingsInr)}
            </span>
          </div>
        )}

        <div className="space-y-1.5 text-sm">
          <div className="flex items-center justify-between text-obsidian-700">
            <span>Insured Express Shipping</span>
            <span className="text-emerald-900 font-medium">Complimentary</span>
          </div>
          <div className="flex items-center justify-between text-base font-semibold text-obsidian-950 pt-2 border-t border-ivory-300">
            <span>Estimated Total</span>
            <span className="text-lg">{formatPrice(cartEffectiveSubtotalInr)}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          <Link
            href="/checkout"
            onClick={closeBag}
            className="btn-luxury-sheen w-full py-3.5 px-6 rounded-xl bg-obsidian-900 hover:bg-obsidian-950 text-ivory-50 text-xs tracking-[0.18em] uppercase font-semibold border border-gold-500/45 flex items-center justify-center gap-2 transition-all shadow-md hover:-translate-y-0.5"
          >
            Proceed to Checkout <ArrowRight className="w-4 h-4 text-gold-400" />
          </Link>
          <Link
            href="/wholesale"
            onClick={closeBag}
            className="w-full py-2.5 px-4 rounded-xl bg-ivory-50 hover:bg-ivory-200 text-obsidian-900 text-xs tracking-[0.14em] uppercase font-medium border border-ivory-300 text-center transition-colors"
          >
            Request Custom B2B Wholesale Invoice
          </Link>
        </div>

        <p className="flex items-center justify-center gap-1.5 text-[11px] text-obsidian-500">
          <ShieldCheck className="w-3.5 h-3.5 text-gold-600" />
          BIS 925 Purity Certified · GST Invoice Available
        </p>
      </div>
    ) : null;

  return (
    <LuxurySideDrawer
      isOpen={isCartOpen}
      onClose={closeBag}
      ariaLabel="Your Chamunda Bag"
      title="Your Chamunda Bag"
      subtitle="Retail & B2B Trade Pricing"
      closeLabel="Close bag"
      headerBadge={
        <ShoppingBag
          className={`w-4 h-4 text-gold-400 ${
            isCartOpen ? "animate-bag-celebrate" : ""
          }`}
        />
      }
      footer={footerContent}
    >
      {cart.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-5">
          <LuxuryEmptyCrest
            isOpen={isCartOpen}
            icon={
              <ShoppingBag
                className={`w-7 h-7 text-gold-600 ${
                  isCartOpen ? "animate-bag-celebrate" : ""
                }`}
              />
            }
          />

          <div
            className={`space-y-1.5 max-w-xs transition-all duration-[550ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isCartOpen
                ? "opacity-100 translate-y-0 delay-200"
                : "opacity-0 translate-y-5 delay-0"
            }`}
          >
            <h3 className="font-serif text-2xl font-semibold text-obsidian-900">
              Your bag is currently empty
            </h3>
            <p className="text-sm text-obsidian-500">
              Explore our BIS 925 hallmarked silver chains, artisanal kadas, and sovereign dress watches.
            </p>
          </div>

          <Link
            href="/shop"
            onClick={closeBag}
            className={`btn-luxury-sheen inline-flex items-center gap-2 px-6 py-3 rounded-full bg-obsidian-900 text-ivory-50 text-xs tracking-[0.16em] uppercase font-medium border border-gold-500/45 hover:bg-obsidian-800 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_-6px_rgba(204,159,58,0.35)] transition-all duration-[550ms] shadow-md ${
              isCartOpen
                ? "opacity-100 translate-y-0 delay-300"
                : "opacity-0 translate-y-5 delay-0"
            }`}
          >
            Explore Collection <ArrowRight className="w-4 h-4 text-gold-400" />
          </Link>
        </div>
      ) : (
        cart.map((item, index) => {
          const effectiveUnit = getEffectiveUnitPriceInr(item);
          const hasBulkDiscount = effectiveUnit < item.unitRetailPriceInr;
          const nextTier = [...item.wholesaleTiers]
            .sort((a, b) => a.minQty - b.minQty)
            .find((t) => item.quantity < t.minQty);

          return (
            <div
              key={item.cartKey}
              style={{
                transitionDelay: isCartOpen
                  ? `${Math.min(index, 5) * 70 + 130}ms`
                  : "0ms",
              }}
              className={`p-4 rounded-2xl bg-ivory-100/75 border border-ivory-300/80 space-y-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-gold-500/45 hover:shadow-sm ${
                isCartOpen
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-4 scale-[0.97]"
              }`}
            >
              <div className="flex gap-4">
                <Link
                  href={`/product/${item.slug}`}
                  onClick={closeBag}
                  className="relative w-20 h-20 rounded-xl overflow-hidden border border-ivory-300 shrink-0 bg-ivory-200 group"
                >
                  <Image
                    src={assetSrc(item.image)}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={closeBag}
                      className="font-serif text-base font-semibold text-obsidian-900 leading-snug hover:text-gold-700"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartKey)}
                      className="text-obsidian-500 hover:text-red-700 p-1 transition-colors cursor-pointer"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-obsidian-500 mt-0.5">
                    Option:{" "}
                    <span className="text-obsidian-800 font-medium">
                      {item.variantLabel}
                    </span>{" "}
                    · {item.sku}
                  </p>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center rounded-lg border border-ivory-300 bg-ivory-50">
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.cartKey, item.quantity - 1)}
                        className="p-1.5 text-obsidian-700 hover:text-obsidian-950 cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold text-obsidian-900 tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(item.cartKey, item.quantity + 1)}
                        className="p-1.5 text-obsidian-700 hover:text-obsidian-950 cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-sm font-semibold text-obsidian-900">
                        {formatPrice(effectiveUnit * item.quantity)}
                      </p>
                      {hasBulkDiscount && (
                        <p className="text-[11px] text-emerald-900 font-medium">
                          Wholesale {formatPrice(effectiveUnit)}/pc applied
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {nextTier && (
                <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-ivory-50 border border-gold-400/35 text-[11px]">
                  <span className="text-obsidian-700 flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-gold-600 shrink-0" />
                    Add {nextTier.minQty - item.quantity} more for {nextTier.discountPercent}% off (
                    {nextTier.label})
                  </span>
                  <button
                    type="button"
                    onClick={() => updateCartQty(item.cartKey, nextTier.minQty)}
                    className="text-gold-700 font-semibold hover:underline shrink-0 ml-2 cursor-pointer"
                  >
                    Apply {nextTier.minQty}
                  </button>
                </div>
              )}
            </div>
          );
        })
      )}
    </LuxurySideDrawer>
  );
}
