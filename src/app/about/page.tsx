import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Gem, ShieldCheck, ArrowRight } from "lucide-react";
import { assetSrc } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Craft & Heritage",
  description:
    "Discover Chamunda Watch & Jewellery's BIS 925 sterling silversmithing standards, diamond-cut cross-hatch faceting, and wholesale integrity.",
};

export default function AboutPage() {
  return (
    <div className="bg-ivory-50 min-h-screen pb-24">
      <section className="bg-obsidian-950 text-ivory-50 border-b border-gold-500/35 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="font-display text-xs tracking-[0.24em] uppercase text-gold-400">
              House of Chamunda
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold leading-tight">
              Honest Bullion.{" "}
              <span className="text-gold-gradient italic">Sovereign Craft.</span>
            </h1>
            <p className="text-base text-ivory-200/80 leading-relaxed max-w-2xl">
              Founded as a trusted Watch &amp; Jewellery wholesaler, Chamunda bridges
              traditional Indian silversmithing with contemporary luxury presentation. Our
              interlocking CW crest stands for lasting purity, fair trade margins, and
              precision finishing across every link and dial.
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <div className="p-8 rounded-3xl bg-ivory-50 border border-gold-400/50 shadow-2xl">
              <Image
                src={assetSrc("/images/chamunda-logo.png")}
                alt="Chamunda Luxury Watch & Jewellery Official Crest"
                width={960}
                height={351}
                preload
                className="w-full max-w-sm h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          <div className="p-7 rounded-3xl bg-ivory-100/80 border border-ivory-300 space-y-3">
            <Gem className="w-7 h-7 text-gold-600" />
            <h3 className="font-serif text-2xl font-semibold text-obsidian-950">
              925 Sterling Integrity
            </h3>
            <p className="text-sm text-obsidian-600 leading-relaxed">
              Every silver chain and kada is milled from 92.5% pure sterling silver with
              skin-friendly alloys and crisp BIS stamping.
            </p>
          </div>
          <div className="p-7 rounded-3xl bg-ivory-100/80 border border-ivory-300 space-y-3">
            <Award className="w-7 h-7 text-gold-600" />
            <h3 className="font-serif text-2xl font-semibold text-obsidian-950">
              Signature Cross-Hatch Cutting
            </h3>
            <p className="text-sm text-obsidian-600 leading-relaxed">
              Our diamond-cut cross-hatch tooling catches natural and evening light cleanly
              across every alternating link.
            </p>
          </div>
          <div className="p-7 rounded-3xl bg-ivory-100/80 border border-ivory-300 space-y-3">
            <ShieldCheck className="w-7 h-7 text-gold-600" />
            <h3 className="font-serif text-2xl font-semibold text-obsidian-950">
              Built for Retail &amp; Trade
            </h3>
            <p className="text-sm text-obsidian-600 leading-relaxed">
              Whether acquiring a single statement piece or stocking an entire jewellery
              counter, every order receives museum-grade quality control.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center rounded-3xl bg-ivory-100 border border-ivory-300 p-6 sm:p-10">
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden border border-gold-500/35">
            <Image
              src={assetSrc("/images/products/silver-chain-02.jpg")}
              alt="Chamunda 925 Silver Chain on Travertine Marble"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-5">
            <p className="font-display text-xs tracking-[0.2em] uppercase text-gold-600 font-semibold">
              Our Palette, Our Promise
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian-950">
              Ivory Alabaster, Forest Obsidian &amp; Sovereign Gold
            </h2>
            <p className="text-sm text-obsidian-700 leading-relaxed">
              Inspired directly by the Chamunda crest, every touchpoint pairs warm ivory
              elegance with deep forest-obsidian poise and brushed antique gold—honoring
              both traditional Indian jewellery heritage and modern executive taste.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-obsidian-900 text-ivory-50 text-xs tracking-[0.16em] uppercase font-semibold border border-gold-400/50"
              >
                Explore Storefront <ArrowRight className="w-4 h-4 text-gold-400" />
              </Link>
              <Link
                href="/wholesale"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-obsidian-900/25 text-obsidian-900 text-xs tracking-[0.16em] uppercase font-semibold hover:bg-ivory-200"
              >
                Wholesale Program
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
