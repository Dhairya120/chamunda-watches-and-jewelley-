"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, PhoneCall, Clock } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function ContactClient() {
  const { showToast } = useStore();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    topic: "Retail Order Help",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    showToast("Message Sent", "Chamunda Concierge will respond shortly.");
  };

  return (
    <div className="bg-ivory-50 min-h-screen pb-24">
      <section className="bg-obsidian-950 text-ivory-50 border-b border-gold-500/35 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="font-display text-xs tracking-[0.22em] uppercase text-gold-400">
            Showroom &amp; Client Concierge
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold">
            Connect With Chamunda
          </h1>
          <p className="text-sm text-ivory-200/75 max-w-xl">
            Need custom chain lengths, wholesale catalog PDFs, or order tracking? Our
            concierge desk responds promptly across WhatsApp, phone, and email.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-3xl bg-ivory-100/80 border border-ivory-300 space-y-4 luxury-card-shadow">
            <h2 className="font-serif text-2xl font-semibold text-obsidian-950">
              Chamunda Trade &amp; Retail Desk
            </h2>
            <div className="space-y-4 text-sm text-obsidian-700">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                <span>
                  Zaveri &amp; Heritage Jewellery Market, Gujarat &amp; Mumbai Trade Desk,
                  India
                </span>
              </p>
              <p className="flex items-center gap-3">
                <PhoneCall className="w-5 h-5 text-gold-600 shrink-0" />
                <span>+91 98250 00108</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-600 shrink-0" />
                <span>concierge@chamundawatchjewellery.com</span>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-gold-600 shrink-0" />
                <span>Monday – Saturday · 10:00 AM to 8:00 PM IST</span>
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-ivory-100/60 border border-ivory-300 p-7 sm:p-9 luxury-card-shadow">
          {sent ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-900 mx-auto" />
              <h3 className="font-serif text-3xl font-semibold text-obsidian-950">
                Inquiry Received
              </h3>
              <p className="text-sm text-obsidian-600">
                Thank you, {form.name}. A Chamunda specialist will reach out to{" "}
                {form.phone}.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="px-6 py-3 rounded-full bg-obsidian-900 text-ivory-50 text-xs uppercase tracking-widest cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-obsidian-950 mb-2">
                Direct Concierge Message
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name *"
                  className="w-full px-4 py-3 rounded-xl bg-ivory-50 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                />
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Phone / WhatsApp *"
                  className="w-full px-4 py-3 rounded-xl bg-ivory-50 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
                />
              </div>
              <select
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-ivory-50 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
              >
                <option>Retail Order Help</option>
                <option>Wholesale Lot &amp; GST Pricing</option>
                <option>Custom Chain Length / Weight</option>
                <option>Watch Warranty &amp; Servicing</option>
              </select>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How may our Watch & Jewellery concierge assist you?"
                className="w-full px-4 py-3 rounded-xl bg-ivory-50 border border-ivory-300 text-sm focus:outline-none focus:border-gold-500"
              />
              <button
                type="submit"
                className="w-full py-4 rounded-xl bg-obsidian-900 hover:bg-obsidian-950 text-ivory-50 text-xs tracking-[0.18em] uppercase font-semibold border border-gold-400/50 cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
