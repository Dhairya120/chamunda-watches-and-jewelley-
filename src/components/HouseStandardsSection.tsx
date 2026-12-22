import Link from "next/link";
import {
  ArrowRight,
  Award,
  Gem,
  Truck,
  Watch,
} from "lucide-react";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    step: "01 · Purity",
    icon: Award,
    title: "BIS 925 Hallmarked",
    description:
      "Pure 92.5% sterling silver verified for skin-safe wear and true weight.",
  },
  {
    step: "02 · Craft",
    icon: Gem,
    title: "Diamond-Cut Finish",
    description:
      "Precision cross-hatched facets crafted to catch light from every angle.",
  },
  {
    step: "03 · Horology",
    icon: Watch,
    title: "Sovereign Horology",
    description:
      "Fluted gold bezels, sapphire glass, and accuracy-regulated movements.",
  },
  {
    step: "04 · Dispatch",
    icon: Truck,
    title: "Direct Trade & Dispatch",
    description:
      "Wholesaler margins with GST billing and 24-hour insured parcel delivery.",
  },
];

export function HouseStandardsSection() {
  return (
    <section className="py-16 sm:py-20 bg-obsidian-950 text-ivory-50 border-y border-gold-500/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Clean Centered Header + Hairline Ornament */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto space-y-2.5 mb-14">
            <p className="font-display text-[11px] tracking-[0.26em] uppercase text-gold-400 font-semibold">
              The Chamunda Standard
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-ivory-50">
              Purity, Craft &amp; <span className="text-gold-gradient italic">Timeless Trust</span>
            </h2>
            <div className="pt-2 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-gold-500/60" />
              <span className="w-1.5 h-1.5 rotate-45 border border-gold-400/80" />
              <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-gold-500/60" />
            </div>
          </div>
        </Reveal>

        {/* Clean 4-Column Horizontal Row with Connecting Gold Hairline & Rotating Dashed Rings */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[40px] left-[12.5%] right-[12.5%] h-[1px] bg-gradient-to-r from-gold-500/20 via-gold-400/45 to-gold-500/20 pointer-events-none"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 relative z-10">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delayMs={idx * 100}>
                  <div className="flex flex-col items-center text-center group px-2">
                    {/* Medallion Backing + Rotating Dashed Gold Outer Ring */}
                    <div className="relative w-[80px] h-[80px] rounded-full bg-obsidian-950 flex items-center justify-center">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-dashed border-gold-400/55 group-hover:border-gold-300 group-hover:scale-105 group-hover:rotate-180 transition-all duration-1000 ease-out"
                      />
                      <div className="relative z-10 w-14 h-14 rounded-full bg-obsidian-900 border border-gold-400/45 flex items-center justify-center text-gold-300 group-hover:bg-gold-gradient group-hover:border-gold-300 group-hover:text-obsidian-950 group-hover:scale-105 transition-all duration-300">
                        <Icon className="w-6 h-6 stroke-[1.7] transition-transform duration-300 group-hover:scale-110" />
                      </div>
                    </div>

                    <span className="font-display text-[10px] tracking-[0.24em] uppercase text-gold-400/75 mt-5 group-hover:text-gold-300 transition-colors">
                      {item.step}
                    </span>

                    <h3 className="font-serif text-2xl font-semibold text-ivory-50 mt-1.5 group-hover:text-gold-300 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-ivory-200/70 leading-relaxed mt-2 max-w-[235px]">
                      {item.description}
                    </p>

                    <span
                      aria-hidden="true"
                      className="mt-4 h-[1px] w-6 group-hover:w-12 bg-gold-500/40 group-hover:bg-gold-400 transition-all duration-500"
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Clean Gold-Bordered Atelier CTA */}
        <Reveal delayMs={180}>
          <div className="mt-12 text-center">
            <Link
              href="/wholesale"
              className="btn-luxury-sheen inline-flex items-center gap-2.5 px-7 py-3 rounded-full border border-gold-500/40 bg-obsidian-900/70 text-xs tracking-[0.2em] uppercase font-semibold text-gold-300 hover:bg-gold-gradient hover:text-obsidian-950 hover:border-gold-300 hover:-translate-y-0.5 transition-all duration-300"
            >
              Explore Wholesale &amp; House Standards <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
