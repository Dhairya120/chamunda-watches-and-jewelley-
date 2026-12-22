"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { assetSrc } from "@/lib/assets";

export function WholesaleClient() {
  const { addToCart, formatPrice, showToast } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    city: "",
    gstNumber: "",
    phone: "",
    category: "925 Silver Chains & Bracelets",
    monthlyVolume: "25–100 Pieces / Month",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast(
      "Wholesale Application Received",
      `Chamunda Trade Desk will contact ${form.ownerName || "you"} within 4 business hours.`
    );
  };

  const lotProduct = PRODUCTS.find((p) => p.category === "Wholesale Lots") ?? PRODUCTS[0];

  return (
    <div className="bg-ivory-50 min-h-screen pb-24">
      {/* Dark Executive Hero */}
      <section className="bg-obsidian-950 text-ivory-50 border-b border-gold-500/35 py-16 sm:py-20 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[500px] h-[500px] rounded-full bg-emerald-900/30 blur-3xl animate-gold-glow"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/80 border border-gold-400/40 text-gold-300 text-[11px] tracking-[0.2em] uppercase font-semibold">
              <Building2 className="w-3.5 h-3.5" />
              Chamunda Wholesaler · B2B Trade Desk
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold leading-tight">
              Direct Source Margins for{" "}
              <span className="text-gold-gradient italic">Jewellery Showrooms</span>
            </h1>
            <p className="text-base text-ivory-200/80 leading-relaxed max-w-2xl">
              Partner directly with Chamunda Watch &amp; Jewellery for fast-turning 925
              hallmarked sterling silver chains, kadas, and sovereign dress timepieces—dispatched
              in sealed anti-tarnish pouches with full GST compliance.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                type="button"
                onClick={() => addToCart(lotProduct, lotProduct.variants[0], 1)}
                className="btn-luxury-sheen inline-flex items-center gap-2 px-7 py-4 rounded-full bg-gold-gradient text-obsidian-950 text-xs tracking-[0.18em] uppercase font-bold shadow-lg cursor-pointer"
              >
                Order 10-Pc Sample Box · {formatPrice(lotProduct.retailPriceInr)}
              </button>
              <a
                href="#trade-application"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-ivory-200/30 text-ivory-50 hover:border-gold-400 text-xs tracking-[0.16em] uppercase font-medium"
              >
                Apply for Master Rate Sheet <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-obsidian-900 border border-gold-500/40 p-5 space-y-4">
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-ivory-200/15">
                <Image
                  src={assetSrc("/images/products/silver-chain-06.jpg")}
                  alt="Chamunda sealed wholesale silver chain pouch"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  preload
                  fetchPriority="high"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-ivory-200/85 px-1">
                <span>Individual Anti-Tarnish Sealed Pouches</span>
                <span className="text-gold-300 font-semibold">MOQ: 5 Pieces</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-3xl bg-ivory-100/80 border border-ivory-300 space-y-3 luxury-card-shadow">
            <PackageCheck className="w-7 h-7 text-gold-600" />
            <h3 className="font-serif text-2xl font-semibold text-obsidian-900">
              Ready-for-Counter Sealing
            </h3>
            <p className="text-sm text-obsidian-600 leading-relaxed">
              Every silver chain ships individually sealed with gram-weight tag, S-hook
              integrity inspection, and tarnish-barrier packaging.
            </p>
          </div>
          <div className="p-7 rounded-3xl bg-ivory-100/80 border border-ivory-300 space-y-3 luxury-card-shadow">
            <FileSpreadsheet className="w-7 h-7 text-gold-600" />
            <h3 className="font-serif text-2xl font-semibold text-obsidian-900">
              Transparent Bullion Math
            </h3>
            <p className="text-sm text-obsidian-600 leading-relaxed">
              Clear tiered discounts (14% to 29% below retail) plus full 3% / 18% HSN-aligned
              GST tax invoicing for effortless trade accounting.
            </p>
          </div>
          <div className="p-7 rounded-3xl bg-ivory-100/80 border border-ivory-300 space-y-3 luxury-card-shadow">
            <ShieldCheck className="w-7 h-7 text-gold-600" />
            <h3 className="font-serif text-2xl font-semibold text-obsidian-900">
              100% Insured Pan-India Cargo
            </h3>
            <p className="text-sm text-obsidian-600 leading-relaxed">
              Tracked armored and air-express jewellery logistics covering Gujarat,
              Maharashtra, Delhi NCR, South India, and Tier-2 showrooms.
            </p>
          </div>
        </div>
      </section>

      {/* Trade Rate Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-ivory-100/80 border border-ivory-300 overflow-hidden luxury-card-shadow">
          <div className="p-6 sm:p-8 border-b border-ivory-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-ivory-100">
            <div>
              <p className="font-display text-xs tracking-[0.2em] uppercase text-gold-600 font-semibold">
                Live Wholesale Matrix
              </p>
              <h2 className="font-serif text-3xl font-semibold text-obsidian-950 mt-1">
                Trade Rate Overview by SKU
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs tracking-[0.16em] uppercase font-semibold text-obsidian-900 hover:text-gold-600"
            >
              Browse Interactive Storefront →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-obsidian-900 text-ivory-100 text-xs uppercase tracking-wider whitespace-nowrap">
                <tr>
                  <th className="py-4 px-4 sm:px-6">Piece / SKU</th>
                  <th className="py-4 px-4">Category</th>
                  <th className="py-4 px-4">Retail MRP</th>
                  <th className="py-4 px-4">Min Trade Qty</th>
                  <th className="py-4 px-4 text-gold-300">Trade Rate</th>
                  <th className="py-4 px-4 sm:px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200">
                {PRODUCTS.map((p) => (
                  <tr key={p.id} className="hover:bg-ivory-50/70 transition-colors">
                    <td className="py-4 px-4 sm:px-6 min-w-[230px]">
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-ivory-300 shrink-0">
                          <Image
                            src={assetSrc(p.images[0].src)}
                            alt={p.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <Link
                            href={`/product/${p.slug}`}
                            className="font-serif text-base font-semibold text-obsidian-950 hover:text-gold-700"
                          >
                            {p.name}
                          </Link>
                          <p className="text-xs text-obsidian-500">{p.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-xs font-medium text-obsidian-700 whitespace-nowrap">
                      {p.category}
                    </td>
                    <td className="py-4 px-4 text-obsidian-500 whitespace-nowrap">
                      {formatPrice(p.retailPriceInr)}
                    </td>
                    <td className="py-4 px-4 font-medium text-obsidian-800 whitespace-nowrap">
                      {p.minWholesaleQty} pcs
                    </td>
                    <td className="py-4 px-4 font-bold text-emerald-900 whitespace-nowrap">
                      {formatPrice(p.wholesalePriceInr)}
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => addToCart(p, p.variants[0], p.minWholesaleQty)}
                        className="px-4 py-2 rounded-lg bg-obsidian-900 hover:bg-obsidian-950 text-ivory-50 text-xs uppercase tracking-wider font-medium border border-gold-500/40 cursor-pointer"
                      >
                        Add {p.minWholesaleQty} pcs
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Trade Application Form */}
      <section id="trade-application" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-ivory-50 border border-gold-500/40 p-7 sm:p-10 luxury-card-shadow">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-900 text-gold-300 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-3xl font-semibold text-obsidian-950">
                Wholesale Desk Application Logged
              </h3>
              <p className="text-sm text-obsidian-600 max-w-md mx-auto">
                Thank you, <strong>{form.ownerName}</strong> ({form.businessName}). Our
                senior Chamunda trade advisor will share the complete PDF rate sheet and
                sample dispatch options to <strong>{form.phone}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 rounded-full bg-obsidian-900 text-ivory-50 text-xs uppercase tracking-widest font-semibold cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2 border-b border-ivory-200 pb-5">
                <p className="font-display text-xs tracking-[0.2em] uppercase text-gold-600 font-semibold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Partner Registration
                </p>
                <h2 className="font-serif text-3xl font-semibold text-obsidian-950">
                  Request Wholesale Catalogue &amp; GST Account
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5">
                    Showroom / Business Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.businessName}
                    onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    placeholder="e.g. Shree Ambika Jewellers"
                    className="w-full px-4 py-3 rounded-xl bg-ivory-100 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5">
                    Contact Person *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.ownerName}
                    onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                    placeholder="Full name"
                    className="w-full px-4 py-3 rounded-xl bg-ivory-100 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl bg-ivory-100 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5">
                    City &amp; State *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="e.g. Rajkot, Gujarat"
                    className="w-full px-4 py-3 rounded-xl bg-ivory-100 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5">
                    GSTIN (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.gstNumber}
                    onChange={(e) => setForm({ ...form, gstNumber: e.target.value })}
                    placeholder="24AAAAA0000A1Z5"
                    className="w-full px-4 py-3 rounded-xl bg-ivory-100 border border-ivory-300 text-sm uppercase focus:outline-none focus:border-gold-500"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5">
                    Estimated Monthly Volume
                  </label>
                  <select
                    value={form.monthlyVolume}
                    onChange={(e) => setForm({ ...form, monthlyVolume: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-ivory-100 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                  >
                    <option>5–25 Pieces / Month</option>
                    <option>25–100 Pieces / Month</option>
                    <option>100+ Pieces / Master Distributor</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5">
                  Preferred Categories / Custom Lengths
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Specify chain gauges, lengths (18/20/22/24 inch), or watch collections of interest..."
                  className="w-full px-4 py-3 rounded-xl bg-ivory-100 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-obsidian-900 hover:bg-obsidian-950 text-ivory-50 text-xs tracking-[0.18em] uppercase font-semibold border border-gold-400/50 shadow-lg cursor-pointer"
              >
                Submit Trade Account Request
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
