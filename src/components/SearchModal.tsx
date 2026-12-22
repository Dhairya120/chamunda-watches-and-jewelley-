"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Search, Sparkles, X } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { useOverlayBehavior } from "@/hooks/useOverlayBehavior";
import { assetSrc } from "@/lib/assets";

const QUICK_KEYWORDS = ["925 Silver", "Emerald", "Ivory Dial", "S-Hook", "Wholesale"];

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, formatPrice, pricingMode } = useStore();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const inputRef = useRef<HTMLInputElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const closeSearch = () => setIsSearchOpen(false);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.72, 260);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  const resetTrackScroll = () => {
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  useOverlayBehavior(isSearchOpen, closeSearch, inputRef);

  const categoryMenu = useMemo(
    () => [
      { label: "All Pieces", value: "All", count: PRODUCTS.length },
      ...CATEGORIES.map((cat) => ({
        label: cat.name,
        value: cat.name,
        count: PRODUCTS.filter((p) => p.category === cat.name).length,
      })),
    ],
    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const categoryMatch =
        selectedCategory === "All" || p.category === selectedCategory;
      if (!categoryMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.metalOrCase.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCategory]);

  return (
    <div
      role="dialog"
      aria-modal={isSearchOpen}
      aria-hidden={!isSearchOpen}
      aria-label="Search Chamunda collection"
      className={`fixed inset-0 z-50 transition-[visibility] duration-[600ms] ${
        isSearchOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
      }`}
    >
      {/* Blurred Soft Backdrop Below Top Curtain */}
      <div
        className={`fixed inset-0 bg-obsidian-950/55 backdrop-blur-[7px] transition-opacity duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isSearchOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={closeSearch}
      />

      {/* Full-Width Top Boutique Atelier Curtain */}
      <section
        className={`relative w-full bg-ivory-50/98 backdrop-blur-xl text-obsidian-900 border-b border-gold-400/40 rounded-b-3xl shadow-[0_32px_90px_-18px_rgba(12,18,14,0.45)] max-h-[88vh] overflow-y-auto overflow-x-hidden transform-gpu ${
          isSearchOpen ? "luxury-top-curtain-open" : "luxury-top-curtain-closed"
        }`}
      >
        {/* Subtle One-Shot Champagne Glint Across Top Bar */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-1/3 z-20 bg-gradient-to-r from-transparent via-white/35 to-transparent ${
            isSearchOpen ? "animate-overlay-beam" : "opacity-0"
          }`}
        />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-6">
          {/* Top Concierge Strip */}
          <div
            className={`flex items-center justify-between gap-4 pb-2.5 transition-all duration-500 ${
              isSearchOpen
                ? "opacity-100 translate-y-0 delay-100"
                : "opacity-0 -translate-y-2 delay-0"
            }`}
          >
            <div className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-gold-700 font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-gold-600" />
              <span>Chamunda Concierge Search</span>
            </div>

            <button
              type="button"
              onClick={closeSearch}
              className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-ivory-200/80 text-xs tracking-[0.14em] uppercase text-obsidian-700 hover:text-obsidian-950 transition-colors cursor-pointer"
              aria-label="Close search"
            >
              <span className="hidden sm:inline text-[10px] text-obsidian-500">Esc</span>
              <span className="p-1 rounded-full bg-ivory-200/80 group-hover:bg-ivory-300 transition-transform duration-300 group-hover:rotate-90">
                <X className="w-4 h-4" />
              </span>
            </button>
          </div>

          {/* Giant Editorial Serif Search Bar */}
          <div className="relative pb-3 sm:pb-4">
            <div className="flex items-center gap-3.5 sm:gap-4">
              <span
                className={`w-10 h-10 rounded-full bg-obsidian-900 border border-gold-500/45 flex items-center justify-center shrink-0 shadow-sm ${
                  isSearchOpen ? "animate-search-focus" : ""
                }`}
              >
                <Search className="w-4 h-4 text-gold-400" />
              </span>

              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  resetTrackScroll();
                }}
                placeholder="Search 925 silver chains, emerald watches, SKUs..."
                className="w-full bg-transparent font-serif text-xl sm:text-3xl text-obsidian-900 placeholder:text-obsidian-500/65 focus:outline-none"
              />

              {(query || selectedCategory !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedCategory("All");
                    resetTrackScroll();
                    inputRef.current?.focus();
                  }}
                  className="text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-full bg-ivory-200/90 text-obsidian-800 hover:bg-ivory-300 transition-colors cursor-pointer shrink-0"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Expanding Center-Out Champagne Gold Hairline */}
            <div className="mt-3 h-[1px] w-full bg-ivory-200 relative overflow-hidden">
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-r from-transparent via-gold-500 to-transparent origin-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isSearchOpen ? "scale-x-100 delay-150" : "scale-x-0 delay-0"
                }`}
              />
            </div>
          </div>

          {/* Two-Column Editorial Directory & Single-Line Showcase */}
          <div className="pt-4 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
            {/* Left Sidebar: Clean Vertical Category Links & Keywords */}
            <div
              className={`lg:col-span-3 space-y-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isSearchOpen
                  ? "opacity-100 translate-y-0 delay-150"
                  : "opacity-0 translate-y-3 delay-0"
              }`}
            >
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-obsidian-500 font-semibold mb-2">
                  Browse Collections
                </p>
                <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5 lg:gap-1">
                  {categoryMenu.map((item) => {
                    const active = selectedCategory === item.value;
                    return (
                      <li key={item.value}>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCategory(item.value);
                            resetTrackScroll();
                          }}
                          className={`w-full flex items-center justify-between py-1.5 px-2.5 sm:px-3 rounded-xl text-left text-xs sm:text-[13px] transition-all duration-200 cursor-pointer ${
                            active
                              ? "bg-obsidian-900 text-ivory-50 font-medium shadow-sm"
                              : "text-obsidian-700 hover:bg-ivory-200/70 hover:text-obsidian-950"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                                active ? "bg-gold-400" : "bg-gold-500/40"
                              }`}
                            />
                            {item.label}
                          </span>
                          <span
                            className={`text-xs tabular-nums ${
                              active ? "text-gold-300" : "text-obsidian-500"
                            }`}
                          >
                            {item.count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-2 border-t border-ivory-200/90">
                <p className="text-[10px] tracking-[0.2em] uppercase text-obsidian-500 font-semibold mb-2">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-x-3.5 gap-y-1.5">
                  {QUICK_KEYWORDS.map((word) => (
                    <button
                      key={word}
                      type="button"
                      onClick={() => {
                        setSelectedCategory("All");
                        setQuery(word);
                        resetTrackScroll();
                        inputRef.current?.focus();
                      }}
                      className="text-xs text-obsidian-700 hover:text-gold-700 underline decoration-gold-500/40 underline-offset-4 transition-colors cursor-pointer"
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Area: Single-Line Horizontal Product Strip */}
            <div className="lg:col-span-9 min-w-0 flex flex-col gap-3.5">
              <div className="flex items-center justify-between gap-4">
                <p
                  className={`text-[10px] tracking-[0.2em] uppercase text-obsidian-500 font-semibold ${
                    isSearchOpen ? "animate-clip-wipe" : "opacity-0"
                  }`}
                >
                  {query || selectedCategory !== "All"
                    ? `Matching Pieces (${results.length})`
                    : "Curated Showroom Pieces"}
                </p>

                <div className="flex items-center gap-3 shrink-0">
                  {results.length > 4 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => scrollTrack("prev")}
                        aria-label="Previous search results"
                        className="w-7 h-7 rounded-full border border-ivory-300 bg-ivory-100/80 hover:border-gold-500/50 hover:bg-ivory-200 text-obsidian-800 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollTrack("next")}
                        aria-label="Next search results"
                        className="w-7 h-7 rounded-full border border-ivory-300 bg-ivory-100/80 hover:border-gold-500/50 hover:bg-ivory-200 text-obsidian-800 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <Link
                    href="/shop"
                    onClick={closeSearch}
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.15em] uppercase font-medium text-gold-700 hover:text-obsidian-950 transition-colors"
                  >
                    Full Catalog <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {results.length === 0 ? (
                <div className="py-10 px-6 rounded-2xl bg-ivory-100/70 border border-ivory-200 text-center space-y-1.5">
                  <p className="font-serif text-xl font-semibold text-obsidian-900">
                    No pieces matched &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-xs text-obsidian-500">
                    Try clearing the filter or searching &ldquo;Silver&rdquo;, &ldquo;Emerald&rdquo;, or &ldquo;Wholesale&rdquo;.
                  </p>
                </div>
              ) : (
                <div
                  ref={trackRef}
                  className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {results.map((product, index) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      onClick={closeSearch}
                      style={{
                        transitionDelay: isSearchOpen
                          ? `${Math.min(index, 5) * 50 + 120}ms`
                          : "0ms",
                      }}
                      className={`group w-[72%] sm:w-[45%] lg:w-[calc((100%-2.625rem)/4)] shrink-0 snap-start p-2.5 rounded-2xl bg-ivory-100/75 hover:bg-ivory-100 border border-ivory-200/90 hover:border-gold-500/45 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-md ${
                        isSearchOpen
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 translate-y-4"
                      }`}
                    >
                      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-ivory-200 border border-ivory-300/70 mb-2.5">
                        <Image
                          src={assetSrc(product.images[0].src)}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 72vw, (max-width: 1024px) 45vw, 240px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <p className="text-[10px] tracking-[0.15em] uppercase text-gold-700 font-semibold">
                        {product.category}
                      </p>
                      <h4 className="font-serif text-[15px] font-semibold text-obsidian-900 truncate group-hover:text-gold-700 transition-colors mt-0.5">
                        {product.name}
                      </h4>
                      <div className="flex items-center justify-between mt-1.5">
                        <span className="text-sm font-semibold text-obsidian-900">
                          {formatPrice(
                            pricingMode === "wholesale"
                              ? product.wholesalePriceInr
                              : product.retailPriceInr
                          )}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-obsidian-500 group-hover:text-gold-700 transition-colors">
                          View <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
