"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";

export function HomeCollectionSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, Math.round(el.clientWidth * 0.75));
    if (direction === "next") {
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 12) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    } else {
      if (el.scrollLeft <= 12) {
        el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
      } else {
        el.scrollBy({ left: -step, behavior: "smooth" });
      }
    }
  };

  return (
    <section className="py-14 sm:py-16 border-t border-ivory-200/80 bg-ivory-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-row items-end justify-between gap-4 mb-8">
            <div className="space-y-2 min-w-0">
              <p className="font-display text-xs tracking-[0.24em] uppercase text-gold-600 font-semibold">
                Curated House Catalogue
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-semibold text-obsidian-950 sm:whitespace-nowrap">
                Watch &amp; Jewellery Editions
              </h2>
              <span className="animate-rule-center block h-[2px] w-24 rounded-full bg-gold-gradient" />
            </div>

            {/* Prev / Next Carousel Buttons */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollTrack("prev")}
                aria-label="Previous products"
                className="w-10 h-10 rounded-full border border-ivory-300 bg-ivory-100/80 text-obsidian-900 hover:bg-obsidian-900 hover:text-gold-300 hover:border-gold-400 flex items-center justify-center transition-all cursor-pointer shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack("next")}
                aria-label="Next products"
                className="w-10 h-10 rounded-full border border-ivory-300 bg-ivory-100/80 text-obsidian-900 hover:bg-obsidian-900 hover:text-gold-300 hover:border-gold-400 flex items-center justify-center transition-all cursor-pointer shadow-sm"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Single-Row Product Slider */}
        <Reveal delayMs={100}>
          <div
            ref={trackRef}
            className="flex items-stretch gap-6 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth pt-3 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="snap-start shrink-0 w-[84%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="mt-8 text-center">
            <Link
              href="/shop"
              className="btn-luxury-sheen inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-ivory-100 hover:bg-obsidian-900 text-obsidian-900 hover:text-ivory-50 border border-obsidian-900/20 hover:border-gold-400 text-xs tracking-[0.18em] uppercase font-semibold transition-all duration-300 shadow-sm"
            >
              Open Full Storefront &amp; Filters <ArrowRight className="w-4 h-4 text-gold-600" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
