"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, Building2, ShoppingBag } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";

const CATEGORIES_LIST = [
  "All",
  "Silver Chains",
  "Luxury Watches",
  "Bracelets & Kadas",
  "Wholesale Lots",
];

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramCat = searchParams.get("category") ?? "All";
  const selectedCategory = CATEGORIES_LIST.includes(paramCat) ? paramCat : "All";

  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">(
    "featured"
  );

  const { pricingMode, setPricingMode } = useStore();

  const selectCategory = (cat: string) => {
    const nextUrl =
      cat === "All" ? "/shop" : `/shop?category=${encodeURIComponent(cat)}`;
    router.replace(nextUrl, { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchesCat =
        selectedCategory === "All" || p.category === selectedCategory;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.metalOrCase.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    return [...list].sort((a, b) => {
      const priceA = pricingMode === "wholesale" ? a.wholesalePriceInr : a.retailPriceInr;
      const priceB = pricingMode === "wholesale" ? b.wholesalePriceInr : b.retailPriceInr;
      if (sortBy === "price-asc") return priceA - priceB;
      if (sortBy === "price-desc") return priceB - priceA;
      if (sortBy === "rating") return b.rating - a.rating;
      return (b.isFlagship ? 1 : 0) - (a.isFlagship ? 1 : 0);
    });
  }, [selectedCategory, searchTerm, sortBy, pricingMode]);

  return (
    <div className="bg-ivory-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-obsidian-950 text-ivory-50 border-b border-gold-500/35 py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-display text-xs tracking-[0.24em] uppercase text-gold-400">
              Chamunda House Catalogue
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold">
              Silver Chains, Kadas &amp; Fine Timepieces
            </h1>
            <p className="text-sm text-ivory-200/75">
              Browse individual collector editions or toggle Wholesaler Mode to view
              volume trade rates across every hallmarked SKU.
            </p>
          </div>

          <div className="inline-flex items-center rounded-full bg-obsidian-900 border border-gold-500/40 p-1 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setPricingMode("retail")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs tracking-[0.14em] uppercase font-medium transition-all cursor-pointer ${
                pricingMode === "retail"
                  ? "bg-gold-gradient text-obsidian-950 font-semibold"
                  : "text-ivory-200 hover:text-ivory-50"
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Retail
            </button>
            <button
              type="button"
              onClick={() => setPricingMode("wholesale")}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs tracking-[0.14em] uppercase font-medium transition-all cursor-pointer ${
                pricingMode === "wholesale"
                  ? "bg-gold-gradient text-obsidian-950 font-semibold"
                  : "text-ivory-200 hover:text-ivory-50"
              }`}
            >
              <Building2 className="w-3.5 h-3.5" /> Wholesaler
            </button>
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-b border-ivory-200">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES_LIST.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => selectCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs tracking-[0.12em] uppercase font-medium border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-obsidian-900 text-ivory-50 border-gold-400"
                    : "bg-ivory-100 text-obsidian-700 border-ivory-300 hover:border-gold-500"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-obsidian-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter by name, SKU, or 925..."
                className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-xl bg-ivory-100 border border-ivory-300 text-xs text-obsidian-900 placeholder:text-obsidian-500 focus:outline-none focus:border-gold-500"
              />
            </div>

            <div className="relative inline-flex items-center">
              <SlidersHorizontal className="w-4 h-4 text-gold-600 absolute left-3.5 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="pl-9 pr-8 py-2.5 rounded-xl bg-ivory-100 border border-ivory-300 text-xs font-medium text-obsidian-900 focus:outline-none focus:border-gold-500 cursor-pointer"
                aria-label="Sort products"
              >
                <option value="featured">Sort: Featured Signature</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
        {filtered.length === 0 ? (
          <div className="py-20 text-center space-y-4">
            <h2 className="font-serif text-3xl text-obsidian-900">
              No pieces found for your filter
            </h2>
            <p className="text-sm text-obsidian-500">
              Reset filters or explore all collections in our Chamunda catalogue.
            </p>
            <button
              type="button"
              onClick={() => {
                selectCategory("All");
                setSearchTerm("");
              }}
              className="px-6 py-3 rounded-full bg-obsidian-900 text-ivory-50 text-xs uppercase tracking-[0.16em] cursor-pointer"
            >
              Show All Pieces
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export function ShopClient() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-ivory-50 flex items-center justify-center text-obsidian-600 text-sm">
          Loading Chamunda Catalogue...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
