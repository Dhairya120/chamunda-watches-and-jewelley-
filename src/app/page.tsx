import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Gem,
  Watch,
} from "lucide-react";
import { CATEGORIES } from "@/data/products";
import { HeroSlider } from "@/components/HeroSlider";
import { HomeCollectionSection } from "@/components/HomeCollectionSection";
import { FlagshipShowcase } from "@/components/FlagshipShowcase";
import { HouseStandardsSection } from "@/components/HouseStandardsSection";
import { PartnerReviewsSection } from "@/components/PartnerReviewsSection";
import { Reveal } from "@/components/Reveal";
import { assetSrc } from "@/lib/assets";

const MARQUEE_ITEMS = [
  "BIS 925 Hallmarked Sterling Silver",
  "Direct Wholesaler & Showroom Rates",
  "Sovereign Gold & Emerald Timepieces",
  "Traditional S-Hook Artisanal Clasps",
  "Sealed Tamper-Proof Dispatch",
  "GST Invoicing for Trade Partners",
];

export default function HomePage() {
  return (
    <div className="bg-ivory-50 text-obsidian-900">
      {/* 1. 3-SLIDE INTERACTIVE LIGHT-IVORY EDITORIAL HERO BANNER */}
      <HeroSlider />

      {/* 2. OBSIDIAN & GOLD MARQUEE BAR */}
      <div className="bg-obsidian-900 border-y border-gold-500/35 py-3.5 overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, i) => (
            <div key={`${text}-${i}`} className="flex items-center shrink-0">
              <span className="font-display text-[11px] sm:text-xs tracking-[0.22em] uppercase text-ivory-100 px-6">
                {text}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. CURATED DEPARTMENTS BENTO */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <p className="font-display text-xs tracking-[0.24em] uppercase text-gold-600 font-semibold">
              The House Departments
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-obsidian-950">
              Crafted for Collectors &amp; Showrooms
            </h2>
            <div className="flex justify-center py-1">
              <span className="animate-rule-center block h-[2px] w-24 rounded-full bg-gold-gradient" />
            </div>
            <p className="text-sm sm:text-base text-obsidian-600">
              Every category reflects our house signature: warm champagne gold, rich emerald
              silk, and unmistakable 925 sterling silver brilliance.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.name} delayMs={idx * 150}>
              <Link
                href={`/shop?category=${encodeURIComponent(cat.slug)}`}
                className="btn-luxury-sheen group block relative aspect-[4/5] rounded-3xl overflow-hidden border border-ivory-300 luxury-card-shadow hover:luxury-card-shadow-hover hover:border-gold-400 hover:-translate-y-2 transition-all duration-500 bg-ivory-100"
              >
                <Image
                  src={assetSrc(cat.image)}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-108 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/65 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-ivory-50/92 backdrop-blur-sm text-[10px] tracking-[0.16em] uppercase font-semibold text-obsidian-900 border border-gold-500/40 shadow-sm">
                    {cat.countLabel}
                  </span>
                </div>
                <div className="absolute bottom-3.5 left-3.5 right-3.5 p-4 rounded-2xl bg-ivory-50/94 backdrop-blur-md border border-gold-500/35 text-obsidian-950 space-y-1 shadow-lg group-hover:border-gold-500 transition-colors">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold group-hover:text-gold-700 transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-obsidian-600 line-clamp-1">{cat.tagline}</p>
                  <span className="inline-flex items-center gap-1.5 pt-1 text-[10px] tracking-[0.16em] uppercase font-semibold text-gold-700">
                    Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. FILTERABLE PRODUCTS SHOWCASE */}
      <HomeCollectionSection />

      {/* 5. INTERACTIVE FLAGSHIP SHOWCASE (ALL 6 REAL CLIENT PHOTOS) */}
      <Reveal>
        <FlagshipShowcase />
      </Reveal>

      {/* 6. PURE CONTENT & ICON BRAND PILLARS */}
      <HouseStandardsSection />

      {/* 7. 3-COLUMN ALTERNATING ANIMATED REVIEWS WALL */}
      <PartnerReviewsSection />

      {/* 8. CRAFTSMANSHIP & DETAIL TRIPTYCH (ABOVE FOOTER) */}
      <section className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2">
              <p className="font-display text-xs tracking-[0.24em] uppercase text-gold-600 font-semibold">
                Anatomy of Perfection
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-obsidian-950">
                Every Facet, Every Second
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase font-semibold text-obsidian-900 hover:text-gold-600"
            >
              Read Our Craft Story <ArrowRight className="w-4 h-4 text-gold-600" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          <Reveal delayMs={0}>
            <div className="h-full rounded-3xl bg-ivory-100/80 border border-ivory-300 overflow-hidden luxury-card-shadow hover:luxury-card-shadow-hover hover:-translate-y-1 transition-all duration-500">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={assetSrc("/images/products/silver-chain-05.jpg")}
                  alt="Precision S-hook clasp and diamond-cut links studio detail"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-gold-600 font-semibold">
                  <Gem className="w-3.5 h-3.5" /> 01 · Precision Link Geometry
                </div>
                <h3 className="font-serif text-2xl font-semibold text-obsidian-900">
                  Artisan S-Hook &amp; Cross-Hatch
                </h3>
                <p className="text-xs text-obsidian-600 leading-relaxed">
                  Hand-calibrated interlocking arches meet a traditional S-hook clasp engineered
                  for effortless security without bulky spring failures.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={110}>
            <div className="h-full rounded-3xl bg-ivory-100/80 border border-ivory-300 overflow-hidden luxury-card-shadow hover:luxury-card-shadow-hover hover:-translate-y-1 transition-all duration-500">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={assetSrc("/images/products/silver-chain-03.jpg")}
                  alt="Silver Chain showcased against rich deep emerald silk"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-gold-600 font-semibold">
                  <Award className="w-3.5 h-3.5" /> 02 · High-Luster Rhodium Coat
                </div>
                <h3 className="font-serif text-2xl font-semibold text-obsidian-900">
                  Mirror-Bright Longevity
                </h3>
                <p className="text-xs text-obsidian-600 leading-relaxed">
                  Subtle protective finishing preserves cool silver luminosity against humidity
                  and daily skin contact, retaining counter appeal year-round.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={220}>
            <div className="h-full rounded-3xl bg-ivory-100/80 border border-ivory-300 overflow-hidden luxury-card-shadow hover:luxury-card-shadow-hover hover:-translate-y-1 transition-all duration-500">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={assetSrc("/images/products/watch-ivory-dial.jpg")}
                  alt="Alabaster Ivory Dial Watch matched to Chamunda palette"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-gold-600 font-semibold">
                  <Watch className="w-3.5 h-3.5" /> 03 · House Horology
                </div>
                <h3 className="font-serif text-2xl font-semibold text-obsidian-900">
                  Paired With Timeless Dials
                </h3>
                <p className="text-xs text-obsidian-600 leading-relaxed">
                  Our watches carry the exact Chamunda ivory-and-gold tonal signature—crafted
                  to complement silver wristwear seamlessly.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
