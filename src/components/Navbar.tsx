"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
  Building2,
  ChevronRight,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useStore } from "@/context/StoreContext";
import { useOverlayBehavior } from "@/hooks/useOverlayBehavior";

const NAV_LINKS = [
  { href: "/shop", label: "Collections" },
  { href: "/shop?category=Silver+Chains", label: "Silver Chains" },
  { href: "/shop?category=Luxury+Watches", label: "Watches" },
  { href: "/wholesale", label: "Wholesale B2B" },
  { href: "/about", label: "Heritage" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  useOverlayBehavior(mobileOpen, () => setMobileOpen(false));
  const {
    cartCount,
    wishlist,
    pricingMode,
    setPricingMode,
    currency,
    setCurrency,
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isSearchOpen,
    setIsSearchOpen,
  } = useStore();

  return (
    <>
      <header className="sticky top-0 z-40 bg-ivory-50/95 backdrop-blur-md border-b border-ivory-200/90 shadow-[0_6px_28px_-14px_rgba(35,41,38,0.14)]">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-12">
        <div className="h-[68px] sm:h-[78px] xl:h-[88px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
          {/* Left: Mobile Menu Button + Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-1 sm:-ml-2 rounded-full text-obsidian-900 hover:bg-ivory-200/70 hover:text-gold-600 transition-colors cursor-pointer"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <BrandLogo variant="dark" size="md" />
          </div>

          {/* Center: Responsive Single-Line Navigation across Laptops & Desktops */}
          <nav
            className="hidden lg:flex items-center justify-center lg:gap-5 xl:gap-9 2xl:gap-12 lg:mx-4 xl:mx-10 2xl:mx-16 flex-1 min-w-0"
            aria-label="Main Navigation"
          >
            {NAV_LINKS.map((link) => {
              const baseHref = link.href.split("?")[0];
              const isActive =
                link.href === "/shop"
                  ? pathname === "/shop"
                  : pathname === baseHref && !link.href.includes("?");

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`group relative whitespace-nowrap text-[11px] xl:text-[12px] tracking-[0.14em] xl:tracking-[0.18em] uppercase font-medium transition-colors py-1.5 ${
                    isActive
                      ? "text-gold-600 font-semibold"
                      : "text-obsidian-900 hover:text-gold-600"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 bottom-0 h-[1.5px] bg-gold-500 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Store Actions */}
          <div className="flex items-center justify-end gap-1 sm:gap-2.5 lg:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search Chamunda collection"
              aria-expanded={isSearchOpen}
              className={`group relative p-2 sm:p-2.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-ivory-200/80 hover:text-gold-600 hover:shadow-[0_6px_16px_-4px_rgba(204,159,58,0.28)] active:scale-90 cursor-pointer ${
                isSearchOpen
                  ? "bg-ivory-200/90 text-gold-700 ring-2 ring-gold-400/35"
                  : "text-obsidian-900"
              }`}
            >
              {isSearchOpen && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full border border-gold-500 animate-ring-burst"
                />
              )}
              <Search
                className={`w-[18px] h-[18px] stroke-[1.8] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-12 ${
                  isSearchOpen ? "scale-110 rotate-12" : ""
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Saved pieces"
              aria-expanded={isWishlistOpen}
              className={`group relative p-2 sm:p-2.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-ivory-200/80 hover:text-gold-600 hover:shadow-[0_6px_16px_-4px_rgba(204,159,58,0.28)] active:scale-90 cursor-pointer ${
                isWishlistOpen
                  ? "bg-ivory-200/90 text-gold-700 ring-2 ring-gold-400/35"
                  : "text-obsidian-900"
              }`}
            >
              {isWishlistOpen && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full border border-gold-500 animate-ring-burst"
                />
              )}
              <Heart
                className={`w-[18px] h-[18px] stroke-[1.8] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110 group-hover:fill-gold-500/20 ${
                  isWishlistOpen ? "scale-110 fill-gold-500/25 text-gold-600" : ""
                }`}
              />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-emerald-900 text-ivory-50 text-[10px] font-semibold flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping bag"
              aria-expanded={isCartOpen}
              className={`group btn-luxury-sheen relative inline-flex items-center gap-2 sm:gap-2.5 pl-3 pr-2.5 sm:pl-4 sm:pr-3.5 py-2 sm:py-2.5 rounded-full bg-obsidian-900 text-ivory-50 hover:bg-obsidian-950 border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-gold-400 hover:shadow-[0_10px_24px_-6px_rgba(204,159,58,0.35)] active:scale-95 cursor-pointer ml-0.5 sm:ml-1 ${
                isCartOpen
                  ? "border-gold-400 ring-2 ring-gold-400/25 shadow-[0_10px_24px_-6px_rgba(204,159,58,0.35)]"
                  : "border-gold-500/45 shadow-sm"
              }`}
            >
              {isCartOpen && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full border border-gold-400/90 animate-ring-burst"
                />
              )}
              <ShoppingBag
                className={`w-4 h-4 text-gold-400 transition-transform duration-300 ease-out group-hover:-rotate-12 group-hover:scale-110 ${
                  isCartOpen ? "-rotate-12 scale-110" : ""
                }`}
              />
              <span className="hidden sm:inline text-[11px] tracking-[0.15em] uppercase font-medium">
                Bag
              </span>
              <span className="min-w-[20px] h-[20px] px-1.5 rounded-full bg-gold-gradient text-obsidian-950 text-[10px] font-bold flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-110">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>
      </header>

      {/* Mobile Navigation Drawer (rendered outside sticky backdrop-filter header) */}
      <div
        role="dialog"
        aria-modal={mobileOpen}
        aria-hidden={!mobileOpen}
        aria-label="Mobile Navigation Menu"
        className={`fixed inset-0 z-50 lg:hidden transition-[visibility] duration-500 ${
          mobileOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
        }`}
      >
        <div
          className={`fixed inset-0 bg-obsidian-950/60 backdrop-blur-sm transition-opacity duration-500 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <nav
          aria-label="Mobile Navigation"
          className={`fixed top-0 bottom-0 left-0 w-80 max-w-[85vw] h-[100dvh] bg-ivory-50 border-r border-gold-500/35 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto transform-gpu transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-ivory-200">
              <BrandLogo variant="dark" size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-full hover:bg-ivory-200 text-obsidian-900 hover:text-gold-600 transition-all duration-300 hover:rotate-90 cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-5 space-y-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between py-3.5 px-3 rounded-xl text-sm tracking-[0.15em] uppercase font-medium transition-colors ${
                  pathname === "/"
                    ? "bg-obsidian-900 text-gold-300 font-semibold"
                    : "text-obsidian-900 hover:bg-ivory-100 border-b border-ivory-200/70"
                }`}
              >
                Home <ChevronRight className="w-4 h-4 text-gold-500" />
              </Link>
              {NAV_LINKS.map((link) => {
                const baseHref = link.href.split("?")[0];
                const isActive =
                  link.href === "/shop"
                    ? pathname === "/shop"
                    : pathname === baseHref && !link.href.includes("?");
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-3.5 px-3 rounded-xl text-sm tracking-[0.15em] uppercase font-medium transition-colors ${
                      isActive
                        ? "bg-obsidian-900 text-gold-300 font-semibold"
                        : "text-obsidian-900 hover:bg-ivory-100 border-b border-ivory-200/70"
                    }`}
                  >
                    {link.label} <ChevronRight className="w-4 h-4 text-gold-500" />
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between py-3.5 px-3 rounded-xl text-sm tracking-[0.15em] uppercase font-medium transition-colors ${
                  pathname === "/contact"
                    ? "bg-obsidian-900 text-gold-300 font-semibold"
                    : "text-obsidian-900 hover:bg-ivory-100 border-b border-ivory-200/70"
                }`}
              >
                Contact &amp; Showroom <ChevronRight className="w-4 h-4 text-gold-500" />
              </Link>
            </div>
          </div>

          <div className="pt-6 border-t border-ivory-200 space-y-4">
            <div className="space-y-2">
              <p className="text-[11px] uppercase tracking-[0.15em] text-obsidian-500">
                Account Pricing Mode
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPricingMode("retail")}
                  className={`py-2.5 rounded-lg text-xs font-medium uppercase tracking-wider border cursor-pointer ${
                    pricingMode === "retail"
                      ? "bg-obsidian-900 text-ivory-50 border-obsidian-900"
                      : "bg-ivory-100 text-obsidian-700 border-ivory-300"
                  }`}
                >
                  Retail
                </button>
                <button
                  type="button"
                  onClick={() => setPricingMode("wholesale")}
                  className={`py-2.5 rounded-lg text-xs font-medium uppercase tracking-wider border inline-flex items-center justify-center gap-1 cursor-pointer ${
                    pricingMode === "wholesale"
                      ? "bg-gold-gradient text-obsidian-950 border-gold-500 font-semibold"
                      : "bg-ivory-100 text-obsidian-700 border-ivory-300"
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" /> Wholesaler
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-ivory-200/70">
              <span className="text-[11px] uppercase tracking-[0.15em] text-obsidian-500">
                Currency
              </span>
              <button
                type="button"
                onClick={() => setCurrency(currency === "INR" ? "USD" : "INR")}
                className="px-3 py-1.5 rounded-lg bg-ivory-100 border border-ivory-300 text-xs font-semibold text-obsidian-900 cursor-pointer"
              >
                {currency === "INR" ? "₹ INR" : "$ USD"}
              </button>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
