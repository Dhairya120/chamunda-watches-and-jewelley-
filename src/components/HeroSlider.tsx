"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Sparkles,
  Watch,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { assetSrc } from "@/lib/assets";

interface HeroSlide {
  id: "silver-chains" | "watches-kadas" | "wholesale-vault";
  bgTone: string;
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  titleLine2: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  featuredProductId: string;
  mainImage: { src: string; alt: string; tag: string; caption: string };
  topSideImage: { src: string; alt: string; caption: string };
  bottomSideImage: { src: string; alt: string; caption: string };
  metrics: { value: string; label: string }[];
}

const SLIDES: HeroSlide[] = [
  {
    id: "silver-chains",
    bgTone: "bg-gradient-to-br from-ivory-50 via-[#FDF7E8] to-ivory-100",
    eyebrow: "Chamunda Flagship · 925 Sterling Silver",
    titleLine1: "Heirloom",
    titleAccent: "Sterling",
    titleLine2: "Signature Facets",
    description:
      "Hand-textured diamond-cut cross-hatch oval links paired with an artisan S-hook clasp—crafted for effortless daily poise and sealed showroom quality.",
    primaryCta: {
      label: "Shop Silver Chain",
      href: "/product/chamunda-signature-faceted-silver-chain",
    },
    secondaryCta: {
      label: "Explore All Chains",
      href: "/shop?category=Silver+Chains",
    },
    featuredProductId: "chamunda-sig-chain-01",
    mainImage: {
      src: "/images/products/silver-chain-04.jpg",
      alt: "Model wearing Chamunda Signature Faceted 925 Silver Chain",
      tag: "Signature 22\" Fit",
      caption: "Faceted 925 Silver Chain",
    },
    topSideImage: {
      src: "/images/products/silver-chain-02.jpg",
      alt: "Chamunda 925 Silver Chain on Travertine Marble",
      caption: "Travertine Studio Edit",
    },
    bottomSideImage: {
      src: "/images/products/silver-chain-01.jpg",
      alt: "Chamunda 925 Silver Chain full length flat lay on champagne silk",
      caption: "Champagne Silk Lay",
    },
    metrics: [
      { value: "925", label: "BIS Hallmarked" },
      { value: "18\"–24\"", label: "4 Gauged Lengths" },
      { value: "24h", label: "Insured Dispatch" },
    ],
  },
  {
    id: "watches-kadas",
    bgTone: "bg-gradient-to-br from-[#FBF6EA] via-ivory-50 to-[#F3EBD8]",
    eyebrow: "Chamunda Horology · Emerald & Gold Edit",
    titleLine1: "Sovereign",
    titleAccent: "Gold",
    titleLine2: "& Emerald Dials",
    description:
      "Coin-edge fluted gold bezels, sunburst emerald and warm ivory dials, paired with hand-hammered 925 sterling silver kadas and faceted curb bracelets.",
    primaryCta: {
      label: "Explore Watches",
      href: "/shop?category=Luxury+Watches",
    },
    secondaryCta: {
      label: "Shop Bracelet & Kada",
      href: "/product/artisan-faceted-silver-bracelet-kada-set",
    },
    featuredProductId: "chamunda-watch-emerald-02",
    mainImage: {
      src: "/images/products/watch-emerald-gold.jpg",
      alt: "Chamunda Sovereign Emerald and Brushed Gold Watch on Emerald Satin",
      tag: "Collector's Horology",
      caption: "Sovereign Emerald & Gold",
    },
    topSideImage: {
      src: "/images/products/watch-ivory-dial.jpg",
      alt: "Alabaster Ivory Dial Brushed Steel Watch",
      caption: "Ivory Dial Edition",
    },
    bottomSideImage: {
      src: "/images/products/silver-bracelet-kada.jpg",
      alt: "Artisan Faceted Silver Link Bracelet and Hand-Hammered Kada",
      caption: "925 Bracelet & Kada",
    },
    metrics: [
      { value: "Sapphire", label: "Anti-Reflective Glass" },
      { value: "50M", label: "Water Resistance" },
      { value: "2 Yr", label: "House Warranty" },
    ],
  },
  {
    id: "wholesale-vault",
    bgTone: "bg-gradient-to-br from-ivory-50 via-[#F8F0DC] to-[#EFE5CE]",
    eyebrow: "Chamunda Wholesaler · B2B Trade Desk",
    titleLine1: "Direct Source",
    titleAccent: "Showroom",
    titleLine2: "Master Lots",
    description:
      "Stock fast-moving 925 sterling silver chains and watches direct from Chamunda. Every lot arrives weight-verified in sealed anti-tarnish pouches with GST billing.",
    primaryCta: {
      label: "Open Wholesale Portal",
      href: "/wholesale",
    },
    secondaryCta: {
      label: "Shop 10-Pc Master Box",
      href: "/product/wholesale-10pc-silver-chain-master-lot",
    },
    featuredProductId: "chamunda-wholesale-lot-04",
    mainImage: {
      src: "/images/products/silver-chain-03.jpg",
      alt: "Chamunda Signature 925 Silver Chain displayed on emerald satin silk",
      tag: "Showroom Display Ready",
      caption: "10-Piece Master Box",
    },
    topSideImage: {
      src: "/images/products/silver-chain-06.jpg",
      alt: "Sealed Chamunda wholesale poly-pouch packaging",
      caption: "Sealed Trade Pouch",
    },
    bottomSideImage: {
      src: "/images/products/silver-chain-05.jpg",
      alt: "Clean studio view showing clasp and link detailing",
      caption: "Assay & Clasp Spec",
    },
    metrics: [
      { value: "29%", label: "Max Trade Margin" },
      { value: "5 Pcs", label: "Low Starting MOQ" },
      { value: "GST", label: "Full Input Credit" },
    ],
  },
];

const AUTO_PLAY_MS = 6000;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const { addToCart, formatPrice, pricingMode } = useStore();

  const slideCount = SLIDES.length;
  const activeSlide = SLIDES[activeIndex];

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (paused) return;
    let timer: number | null = null;

    const startTimer = () => {
      if (timer !== null) window.clearInterval(timer);
      if (!document.hidden) {
        timer = window.setInterval(goNext, AUTO_PLAY_MS);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (timer !== null) {
          window.clearInterval(timer);
          timer = null;
        }
      } else {
        startTimer();
      }
    };

    startTimer();
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (timer !== null) window.clearInterval(timer);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [paused, goNext]);

  const featuredProduct =
    PRODUCTS.find((p) => p.id === activeSlide.featuredProductId) ?? PRODUCTS[0];
  const featuredPrice =
    pricingMode === "wholesale"
      ? featuredProduct.wholesalePriceInr
      : featuredProduct.retailPriceInr;

  const quickAddQty =
    pricingMode === "wholesale" ? featuredProduct.minWholesaleQty : 1;

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (delta > 50) goPrev();
        if (delta < -50) goNext();
        touchStartX.current = null;
      }}
      aria-roledescription="carousel"
      aria-label="Chamunda Featured Collections Banner"
      className={`relative overflow-hidden border-b border-ivory-200 text-obsidian-900 transition-colors duration-700 ${activeSlide.bgTone}`}
    >
      {/* Ambient Radial Gold Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-[640px] h-[640px] rounded-full bg-gold-400/16 blur-3xl animate-gold-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full bg-gold-300/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent"
      />

      {/* Left / Right Slider Arrow Buttons (Desktop & Tablet Side Gutters) */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden md:flex absolute left-2.5 lg:left-3 xl:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 xl:w-11 xl:h-11 rounded-full items-center justify-center border bg-ivory-50/90 border-gold-500/45 text-obsidian-900 hover:bg-obsidian-900 hover:text-gold-300 hover:border-gold-400 backdrop-blur-md shadow-md transition-all cursor-pointer opacity-85 hover:opacity-100"
      >
        <ChevronLeft className="w-4 h-4 xl:w-5 xl:h-5" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden md:flex absolute right-2.5 lg:right-3 xl:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 xl:w-11 xl:h-11 rounded-full items-center justify-center border bg-ivory-50/90 border-gold-500/45 text-obsidian-900 hover:bg-obsidian-900 hover:text-gold-300 hover:border-gold-400 backdrop-blur-md shadow-md transition-all cursor-pointer opacity-85 hover:opacity-100"
      >
        <ChevronRight className="w-4 h-4 xl:w-5 xl:h-5" />
      </button>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-14 xl:px-16 py-8 sm:py-12 lg:py-14 xl:py-18 relative">
        <div
          key={activeSlide.id}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center lg:min-h-[480px] xl:min-h-[530px]"
        >
          {/* Left Editorial Content */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="animate-hero-stagger-1 inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-1.5 rounded-full bg-ivory-50 border border-gold-500/45 text-obsidian-900 shadow-sm max-w-full">
              <Image
                src={assetSrc("/images/chamunda-monogram.png")}
                alt="CW Monogram"
                width={16}
                height={16}
                loading="eager"
                className="w-4 h-4 object-contain shrink-0"
              />
              <span className="font-display text-[9px] sm:text-[11px] tracking-[0.15em] sm:tracking-[0.2em] uppercase font-semibold truncate">
                {activeSlide.eyebrow}
              </span>
            </div>

            <div className="animate-hero-stagger-2 space-y-2">
              <h1 className="font-serif text-[34px] sm:text-5xl lg:text-[52px] xl:text-[64px] font-semibold leading-[1.06] tracking-tight text-obsidian-950">
                {activeSlide.titleLine1}{" "}
                <span className="relative inline-block">
                  <span className="text-gold-gradient italic font-bold">
                    {activeSlide.titleAccent}
                  </span>
                  <span
                    aria-hidden="true"
                    className="animate-draw-gold absolute left-0 -bottom-1 h-[2px] w-full bg-gold-gradient rounded-full"
                  />
                </span>
                <br />
                {activeSlide.titleLine2}
              </h1>
            </div>

            <p className="animate-hero-stagger-3 text-base sm:text-lg leading-relaxed max-w-xl text-obsidian-700">
              {activeSlide.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-hero-stagger-4 flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href={activeSlide.primaryCta.href}
                className="btn-luxury-sheen inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-xs tracking-[0.18em] uppercase font-semibold bg-obsidian-900 hover:bg-obsidian-950 text-ivory-50 border border-gold-400/55 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                {activeSlide.primaryCta.label}
                <ArrowRight className="w-4 h-4 text-gold-400" />
              </Link>

              <Link
                href={activeSlide.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full text-xs tracking-[0.16em] uppercase font-semibold bg-ivory-50 hover:bg-ivory-200 text-obsidian-900 border border-gold-500/45 shadow-sm hover:-translate-y-0.5 transition-all"
              >
                {activeSlide.id === "wholesale-vault" ? (
                  <Building2 className="w-4 h-4 text-gold-600" />
                ) : activeSlide.id === "watches-kadas" ? (
                  <Watch className="w-4 h-4 text-gold-600" />
                ) : (
                  <Sparkles className="w-4 h-4 text-gold-600" />
                )}
                {activeSlide.secondaryCta.label}
              </Link>
            </div>

            {/* Slide Metrics Strip + Mobile Slider Arrows */}
            <div className="animate-hero-stagger-5 flex flex-col sm:flex-row sm:items-end justify-between gap-5 pt-5 sm:pt-6 border-t border-ivory-300/80">
              <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-lg flex-1">
                {activeSlide.metrics.map((m, idx) => (
                  <div key={m.label}>
                    <p
                      className={`font-serif text-xl sm:text-2xl xl:text-3xl font-bold ${
                        idx === 1
                          ? "text-gold-600"
                          : idx === 2
                          ? "text-emerald-900"
                          : "text-obsidian-950"
                      }`}
                    >
                      {m.value}
                    </p>
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.11em] sm:tracking-[0.13em] mt-0.5 text-obsidian-500">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Clean Mobile Slide Nav Buttons (so arrows never overlap mobile content) */}
              <div className="flex md:hidden items-center justify-between gap-3 pt-1">
                <span className="text-[10px] font-display tracking-[0.18em] uppercase text-obsidian-500">
                  Slide 0{activeIndex + 1} / 0{slideCount}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous slide on mobile"
                    className="w-9 h-9 rounded-full border border-gold-500/45 bg-ivory-50 text-obsidian-900 flex items-center justify-center shadow-sm cursor-pointer active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next slide on mobile"
                    className="w-9 h-9 rounded-full border border-gold-500/45 bg-ivory-50 text-obsidian-900 flex items-center justify-center shadow-sm cursor-pointer active:scale-95"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Arch Product Showcase — Royal Arch + Rotating Seal + Twin Tiles */}
          <div className="lg:col-span-6 relative">
            <div className="relative">
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -top-5 left-2 lg:-left-4 z-20 w-24 h-24 rounded-full bg-ivory-50/92 backdrop-blur-sm border border-gold-500/45 items-center justify-center shadow-lg pointer-events-none"
              >
                <svg
                  viewBox="0 0 120 120"
                  className="w-20 h-20 animate-spin-slow text-gold-700"
                >
                  <defs>
                    <path
                      id="chamundaSealCircle"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text
                    fill="currentColor"
                    fontSize="8.4"
                    fontWeight="600"
                    letterSpacing="2.1"
                  >
                    <textPath href="#chamundaSealCircle" startOffset="0%">
                      CHAMUNDA · 925 STERLING · HOROLOGY ·
                    </textPath>
                  </text>
                </svg>
                <Image
                  src={assetSrc("/images/chamunda-monogram.png")}
                  alt=""
                  width={28}
                  height={28}
                  loading="eager"
                  className="absolute w-7 h-7 object-contain"
                />
              </div>

              <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center">
                <div className="col-span-7 relative group animate-hero-visual-main">
                  <div className="p-1.5 sm:p-2 rounded-t-[130px] sm:rounded-t-[190px] rounded-b-2xl sm:rounded-b-[2rem] bg-ivory-50/85 border border-gold-500/50 luxury-card-shadow">
                    <div className="relative aspect-[4/5] rounded-t-[122px] sm:rounded-t-[180px] rounded-b-[1.1rem] sm:rounded-b-[1.6rem] overflow-hidden bg-ivory-200">
                      <Image
                        src={assetSrc(activeSlide.mainImage.src)}
                        alt={activeSlide.mainImage.alt}
                        fill
                        sizes="(max-width: 1024px) 58vw, 28vw"
                        preload={activeIndex === 0}
                        fetchPriority={activeIndex === 0 ? "high" : "auto"}
                        loading="eager"
                        quality={85}
                        className="object-cover animate-ken-burns group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/55 via-transparent to-transparent" />

                      <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl bg-ivory-50/94 backdrop-blur-md border border-gold-500/45 shadow-lg flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="hidden sm:inline-flex items-center gap-1 text-[9px] tracking-[0.18em] uppercase text-gold-600 font-semibold">
                            <Sparkles className="w-2.5 h-2.5" /> {activeSlide.mainImage.tag}
                          </span>
                          <p className="font-serif text-sm sm:text-lg font-semibold text-obsidian-950 leading-tight truncate">
                            {activeSlide.mainImage.caption}
                          </p>
                          <p className="text-[11px] sm:text-xs text-emerald-900 font-semibold mt-0.5">
                            {formatPrice(featuredPrice)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            addToCart(featuredProduct, featuredProduct.variants[0], quickAddQty)
                          }
                          aria-label={`Quick add ${featuredProduct.name} to bag`}
                          className="p-2 sm:p-2.5 rounded-full bg-obsidian-900 text-gold-400 hover:bg-gold-400 hover:text-obsidian-950 hover:scale-110 transition-all shadow-md cursor-pointer shrink-0 border border-gold-400/40"
                        >
                          <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-span-5 space-y-3 sm:space-y-4">
                  <div className="animate-hero-visual-side-1">
                    <Link
                      href={activeSlide.primaryCta.href}
                      className="block relative aspect-square rounded-2xl overflow-hidden p-1.5 bg-ivory-50/90 border border-gold-500/40 luxury-card-shadow group animate-float-gentle"
                    >
                      <div className="relative w-full h-full rounded-xl overflow-hidden">
                        <Image
                          src={assetSrc(activeSlide.topSideImage.src)}
                          alt={activeSlide.topSideImage.alt}
                          fill
                          sizes="(max-width: 1024px) 42vw, 20vw"
                          loading="eager"
                          className="object-cover group-hover:scale-108 transition-transform duration-700"
                        />
                        <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1.5 rounded-lg bg-ivory-50/95 backdrop-blur-sm border border-gold-500/35 shadow-sm">
                          <p className="text-[10px] tracking-[0.14em] uppercase font-semibold text-obsidian-900 truncate">
                            {activeSlide.topSideImage.caption}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </div>

                  <div className="animate-hero-visual-side-2">
                    <Link
                      href={activeSlide.secondaryCta.href}
                      className="block relative aspect-square rounded-2xl overflow-hidden p-1.5 bg-ivory-50/90 border border-gold-500/45 luxury-card-shadow group animate-float-gentle-delayed"
                    >
                      <div className="relative w-full h-full rounded-xl overflow-hidden">
                        <Image
                          src={assetSrc(activeSlide.bottomSideImage.src)}
                          alt={activeSlide.bottomSideImage.alt}
                          fill
                          sizes="(max-width: 1024px) 42vw, 20vw"
                          loading="eager"
                          className="object-cover group-hover:scale-108 transition-transform duration-700"
                        />
                        <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1.5 rounded-lg bg-ivory-50/95 backdrop-blur-sm border border-gold-500/35 shadow-sm">
                          <p className="text-[10px] tracking-[0.14em] uppercase font-semibold text-gold-700 truncate">
                            {activeSlide.bottomSideImage.caption}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
