"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  CheckCircle2,
  Lock,
  ShieldCheck,
  ShoppingBag,
  ArrowLeft,
  Building2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { assetSrc } from "@/lib/assets";

export function CheckoutClient() {
  const {
    cart,
    getEffectiveUnitPriceInr,
    cartEffectiveSubtotalInr,
    cartSavingsInr,
    formatPrice,
    clearCart,
  } = useStore();

  const [orderId, setOrderId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "neft" | "cod">(
    "upi"
  );
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
    gstin: "",
  });

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `CHM-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    clearCart();
  };

  if (orderId) {
    return (
      <div className="min-h-[75vh] bg-ivory-50 flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full rounded-3xl bg-ivory-100/80 border border-gold-500/45 p-8 sm:p-10 text-center space-y-5 luxury-card-shadow">
          <div className="w-16 h-16 rounded-full bg-emerald-900 text-gold-300 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <p className="font-display text-xs tracking-[0.22em] uppercase text-gold-600 font-semibold">
            Chamunda Order Confirmed
          </p>
          <h1 className="font-serif text-4xl font-semibold text-obsidian-950">
            Thank You, {form.fullName || "Valued Patron"}
          </h1>
          <p className="text-sm text-obsidian-700 leading-relaxed">
            Your order <span className="font-bold text-obsidian-950">{orderId}</span> has
            been queued for hallmarked weight verification and insured dispatch to{" "}
            <span className="font-semibold">{form.city || "your address"}</span>.
          </p>
          <div className="p-4 rounded-2xl bg-ivory-50 border border-ivory-300 text-xs text-obsidian-600 space-y-1">
            <p>
              Payment Method: <strong className="uppercase">{paymentMethod}</strong>
            </p>
            <p>
              Confirmation sent to: <strong>{form.email || form.phone}</strong>
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-obsidian-900 text-ivory-50 text-xs tracking-[0.18em] uppercase font-semibold border border-gold-400/50"
          >
            Continue Exploring Chamunda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ivory-50 min-h-screen py-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between border-b border-ivory-200 pb-6 mb-10">
          <div>
            <p className="font-display text-xs tracking-[0.2em] uppercase text-gold-600 font-semibold">
              Insured Checkout
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-obsidian-950 mt-1">
              Complete Your Chamunda Order
            </h1>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-obsidian-800 hover:text-gold-600"
          >
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="py-20 text-center space-y-4 rounded-3xl bg-ivory-100/70 border border-ivory-300">
            <ShoppingBag className="w-10 h-10 text-gold-600 mx-auto" />
            <h2 className="font-serif text-3xl font-semibold text-obsidian-950">
              Your bag is empty
            </h2>
            <p className="text-sm text-obsidian-600">
              Add silver chains, kadas, or luxury watches before proceeding to checkout.
            </p>
            <Link
              href="/shop"
              className="inline-block px-7 py-3.5 rounded-full bg-obsidian-900 text-ivory-50 text-xs uppercase tracking-[0.16em] font-semibold"
            >
              Browse Catalogue
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Form */}
            <form
              onSubmit={handlePlaceOrder}
              className="lg:col-span-7 rounded-3xl bg-ivory-100/60 border border-ivory-300 p-6 sm:p-8 space-y-7 luxury-card-shadow"
            >
              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-obsidian-950 border-b border-ivory-200 pb-3">
                  1. Dispatch &amp; Billing Details
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Recipient or Showroom Buyer"
                      className="w-full px-4 py-3 rounded-xl bg-ivory-50 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5">
                      Mobile Number *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-ivory-50 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-ivory-50 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5">
                      Delivery Street Address *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Shop / Flat no., Building, Jewellery Market"
                      className="w-full px-4 py-3 rounded-xl bg-ivory-50 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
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
                      placeholder="e.g. Ahmedabad, Gujarat"
                      className="w-full px-4 py-3 rounded-xl bg-ivory-50 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5">
                      PIN Code *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.pincode}
                      onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                      placeholder="380001"
                      className="w-full px-4 py-3 rounded-xl bg-ivory-50 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-wider font-semibold text-obsidian-800 mb-1.5 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-gold-600" />
                      GSTIN for Wholesale Tax Invoice (Optional)
                    </label>
                    <input
                      type="text"
                      value={form.gstin}
                      onChange={(e) => setForm({ ...form, gstin: e.target.value })}
                      placeholder="Enter 15-digit GSTIN for trade input credit"
                      className="w-full px-4 py-3 rounded-xl bg-ivory-50 border border-ivory-300 text-sm uppercase focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="font-serif text-2xl font-semibold text-obsidian-950 border-b border-ivory-200 pb-3">
                  2. Settlement Method
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: "upi", title: "UPI Instant", sub: "GPay · PhonePe · BHIM" },
                    { id: "card", title: "Credit / Debit Card", sub: "Visa · Mastercard · RuPay" },
                    { id: "neft", title: "NEFT / RTGS Trade", sub: "Ideal for Wholesale Lots" },
                    { id: "cod", title: "Insured Pay on Delivery", sub: "Verify sealed parcel first" },
                  ].map((pm) => (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id as typeof paymentMethod)}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                        paymentMethod === pm.id
                          ? "bg-obsidian-900 text-ivory-50 border-gold-400 shadow-md"
                          : "bg-ivory-50 text-obsidian-800 border-ivory-300 hover:border-gold-500"
                      }`}
                    >
                      <span className="block text-sm font-semibold">{pm.title}</span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          paymentMethod === pm.id ? "text-gold-300" : "text-obsidian-500"
                        }`}
                      >
                        {pm.sub}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-obsidian-900 hover:bg-obsidian-950 text-ivory-50 text-xs tracking-[0.2em] uppercase font-semibold border border-gold-400/50 inline-flex items-center justify-center gap-2 shadow-xl cursor-pointer"
              >
                <Lock className="w-4 h-4 text-gold-400" />
                Place Insured Order · {formatPrice(cartEffectiveSubtotalInr)}
              </button>
            </form>

            {/* Right Summary */}
            <aside className="lg:col-span-5 rounded-3xl bg-obsidian-950 text-ivory-50 border border-gold-500/35 p-6 sm:p-8 space-y-6 lg:sticky lg:top-28">
              <h2 className="font-serif text-2xl font-semibold border-b border-ivory-200/15 pb-4">
                Order Summary
              </h2>

              <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
                {cart.map((item) => {
                  const unit = getEffectiveUnitPriceInr(item);
                  return (
                    <div key={item.cartKey} className="flex items-center gap-3.5">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-ivory-200/20 shrink-0">
                        <Image
                          src={assetSrc(item.image)}
                          alt={item.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-serif text-base font-medium truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-ivory-200/65">
                          {item.variantLabel} × {item.quantity}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-gold-300 shrink-0">
                        {formatPrice(unit * item.quantity)}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2.5 pt-4 border-t border-ivory-200/15 text-sm">
                {cartSavingsInr > 0 && (
                  <div className="flex justify-between text-emerald-300">
                    <span>Wholesale Volume Savings</span>
                    <span>-{formatPrice(cartSavingsInr)}</span>
                  </div>
                )}
                <div className="flex justify-between text-ivory-200/75">
                  <span>Insured Armored Dispatch</span>
                  <span className="text-gold-300">Complimentary</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-3 border-t border-ivory-200/15 text-ivory-50">
                  <span>Total Payable</span>
                  <span className="text-gold-300">
                    {formatPrice(cartEffectiveSubtotalInr)}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-obsidian-900 border border-ivory-200/10 flex items-start gap-3 text-xs text-ivory-200/75">
                <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0" />
                <p>
                  Every silver chain and luxury timepiece undergoes ultrasonic finishing and
                  tamper-evident pouch sealing before leaving Chamunda Watch &amp; Jewellery.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
