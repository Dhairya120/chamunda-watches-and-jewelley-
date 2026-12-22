"use client";

import { Sparkles, Building2, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function AnnouncementBar() {
  const { pricingMode, setPricingMode, currency, setCurrency } = useStore();

  return (
    <div className="bg-obsidian-950 text-ivory-50 border-b border-gold-500/30">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-12 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* Left: Crisp Single-Line House Guarantee */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 flex-1 overflow-hidden">
          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold-400 shrink-0" />
          <p className="truncate text-[9px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.16em] uppercase text-ivory-200/90 font-medium">
            <span className="hidden lg:inline">
              BIS 925 Hallmarked Silver &amp; House Horology · Insured Dispatch Across India
            </span>
            <span className="hidden sm:inline lg:hidden">
              BIS 925 Silver · Insured India Dispatch
            </span>
            <span className="sm:hidden">BIS 925 · Insured Dispatch</span>
          </p>
        </div>

        {/* Right: Pricing Mode & Currency Pills */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 whitespace-nowrap">
          <div
            role="group"
            aria-label="Pricing mode"
            className="inline-flex items-center rounded-full bg-obsidian-900 border border-gold-500/40 p-0.5 shadow-inner"
          >
            <button
              type="button"
              onClick={() => setPricingMode("retail")}
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.14em] uppercase transition-all cursor-pointer ${
                pricingMode === "retail"
                  ? "bg-gold-gradient text-obsidian-950 font-semibold shadow-sm"
                  : "text-ivory-200/75 hover:text-ivory-50"
              }`}
            >
              <ShoppingBag className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              Retail
            </button>
            <button
              type="button"
              onClick={() => setPricingMode("wholesale")}
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-full text-[9px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.14em] uppercase transition-all cursor-pointer ${
                pricingMode === "wholesale"
                  ? "bg-gold-gradient text-obsidian-950 font-semibold shadow-sm"
                  : "text-ivory-200/75 hover:text-ivory-50"
              }`}
            >
              <Building2 className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              Wholesaler
            </button>
          </div>

          <button
            type="button"
            onClick={() => setCurrency(currency === "INR" ? "USD" : "INR")}
            className="px-2 sm:px-3 py-1 rounded-full bg-obsidian-900 border border-ivory-200/25 text-[9px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.12em] uppercase font-medium text-gold-300 hover:border-gold-400 hover:text-gold-200 transition-colors cursor-pointer"
            title="Switch Currency"
          >
            {currency === "INR" ? "₹ INR" : "$ USD"}
          </button>
        </div>
      </div>
    </div>
  );
}
