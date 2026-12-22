"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  PhoneCall,
  Clock,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useStore } from "@/context/StoreContext";

const COLLECTION_LINKS = [
  { href: "/shop", label: "All Pieces" },
  { href: "/shop?category=Silver+Chains", label: "925 Silver Chains" },
  { href: "/shop?category=Luxury+Watches", label: "Luxury Watches" },
  { href: "/shop?category=Bracelets+%26+Kadas", label: "Bracelets & Kadas" },
  { href: "/shop?category=Wholesale+Lots", label: "Wholesale Lots" },
];

const HOUSE_LINKS = [
  { href: "/about", label: "Craft & Heritage" },
  { href: "/wholesale", label: "B2B Trade Program" },
  { href: "/checkout", label: "Shopping Bag & Checkout" },
  { href: "/contact", label: "Showroom Concierge" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useStore();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    showToast(
      "Welcome to Chamunda Private List",
      `New catalog editions & trade sheets will be sent to ${email}.`
    );
    setEmail("");
  };

  return (
    <footer className="bg-obsidian-950 text-ivory-100 border-t border-gold-500/35 relative overflow-hidden">
      {/* Subtle Top Gold Shimmer Rule & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[620px] h-[240px] rounded-full bg-gold-500/6 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Top Row: Crest + House Bio & Private VIP / Trade Dispatch Form */}
        <div className="py-12 sm:py-14 border-b border-ivory-200/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-12">
          <div className="space-y-4 max-w-lg">
            <div className="inline-block transition-transform duration-300 hover:scale-[1.02]">
              <BrandLogo variant="light" size="lg" />
            </div>
            <p className="text-sm text-ivory-200/70 leading-relaxed">
              Uniting Indian sterling silversmithing with contemporary house horology—crafted
              for private collectors and partner showrooms nationwide.
            </p>
          </div>

          <div className="w-full lg:max-w-md space-y-2.5">
            <p className="font-display text-[11px] tracking-[0.2em] uppercase text-gold-400 font-semibold">
              Private Releases &amp; Trade Rate Sheet
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-emerald-950/80 border border-gold-400/45 text-xs text-ivory-100">
                <CheckCircle2 className="w-4 h-4 text-gold-300 shrink-0" />
                <span>You&apos;re subscribed to Chamunda editions &amp; wholesale updates.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center p-1.5 rounded-full bg-obsidian-900/90 border border-gold-500/35 focus-within:border-gold-400 hover:border-gold-400/60 transition-colors shadow-inner"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email for catalog & private drops"
                  aria-label="Email for Chamunda catalog and releases"
                  className="flex-1 min-w-0 bg-transparent px-3 sm:px-4 py-2 text-xs sm:text-sm text-ivory-50 placeholder:text-ivory-200/45 focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-luxury-sheen inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-full bg-gold-gradient text-obsidian-950 text-[11px] tracking-[0.16em] uppercase font-bold shrink-0 cursor-pointer hover:scale-[1.03] transition-all"
                >
                  Join <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Middle Row: Perfectly Aligned 4-Column Navigation & Concierge with Hover Motion */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-3 space-y-4">
            <h5 className="font-display text-xs tracking-[0.2em] uppercase text-gold-400 font-semibold whitespace-nowrap">
              Collections
            </h5>
            <ul className="space-y-2.5 text-sm text-ivory-200/75">
              {COLLECTION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 hover:text-gold-300 hover:translate-x-1.5 transition-all duration-300"
                  >
                    <span className="w-0 h-[1.5px] bg-gold-400 group-hover:w-3 transition-all duration-300" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h5 className="font-display text-xs tracking-[0.2em] uppercase text-gold-400 font-semibold whitespace-nowrap">
              The House
            </h5>
            <ul className="space-y-2.5 text-sm text-ivory-200/75">
              {HOUSE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 hover:text-gold-300 hover:translate-x-1.5 transition-all duration-300"
                  >
                    <span className="w-0 h-[1.5px] bg-gold-400 group-hover:w-3 transition-all duration-300" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h5 className="font-display text-xs tracking-[0.2em] uppercase text-gold-400 font-semibold whitespace-nowrap">
              Assurance &amp; Care
            </h5>
            <ul className="space-y-2.5 text-sm text-ivory-200/75">
              {[
                "BIS 925 Purity Stamp",
                "Insured Armored Dispatch",
                "GST Tax Invoice (B2B)",
                "Lifetime Ultrasonic Re-Polish",
              ].map((line) => (
                <li
                  key={line}
                  className="group flex items-center gap-2 hover:text-ivory-50 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500/60 group-hover:bg-gold-400 group-hover:scale-125 transition-all" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h5 className="font-display text-xs tracking-[0.2em] uppercase text-gold-400 font-semibold whitespace-nowrap">
              Showroom Desk
            </h5>
            <div className="space-y-3 text-sm text-ivory-200/75">
              <p className="flex items-start gap-2.5 group hover:text-ivory-50 transition-colors">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span>Zaveri &amp; Heritage Market, Gujarat · Mumbai, India</span>
              </p>
              <a
                href="tel:+919825000108"
                className="flex items-center gap-2.5 group hover:text-gold-300 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-gold-400 shrink-0 group-hover:rotate-12 transition-transform" />
                <span>+91 98250 00108</span>
              </a>
              <p className="flex items-center gap-2.5 group hover:text-ivory-50 transition-colors">
                <Clock className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Mon – Sat · 10:00 AM – 8:00 PM</span>
              </p>
              <a
                href="mailto:concierge@chamundawatchjewellery.com"
                className="flex items-center gap-2.5 group hover:text-gold-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-gold-400 shrink-0 group-hover:scale-110 transition-transform" />
                <span className="truncate">concierge@chamundawatchjewellery.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="border-t border-ivory-200/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-center sm:text-left text-xs text-ivory-200/55">
          <p>
            &copy; {new Date().getFullYear()} Chamunda Wholesaler · Watch &amp; Jewellery. All rights reserved.
          </p>

          <span className="tracking-[0.16em] uppercase text-[10px] text-gold-400/80">
            UPI · Cards · NEFT · Insured COD
          </span>
        </div>
      </div>
    </footer>
  );
}
