"use client";

import { useEffect, useState } from "react";
import { ArrowUp, PhoneCall } from "lucide-react";

export function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 220);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Left Floating Call Button */}
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 group flex items-center gap-2.5">
        <a
          href="tel:+919825000108"
          aria-label="Call Chamunda Concierge"
          className="relative w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-obsidian-900 border border-gold-400/65 text-gold-300 hover:bg-gold-400 hover:text-obsidian-950 hover:border-gold-300 hover:scale-110 transition-all duration-300 shadow-[0_12px_30px_-8px_rgba(23,28,25,0.55)] flex items-center justify-center"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-gold-400/45 animate-ping opacity-30 pointer-events-none"
          />
          <PhoneCall className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:rotate-12" />
        </a>

        <span className="hidden sm:inline-flex pointer-events-none opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 px-3.5 py-1.5 rounded-full bg-obsidian-950/95 border border-gold-400/45 text-ivory-50 text-[11px] tracking-[0.12em] uppercase font-semibold shadow-lg whitespace-nowrap">
          Call +91 98250 00108
        </span>
      </div>

      {/* Right Floating Stack: Scroll-to-Top Above WhatsApp */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5 sm:gap-3">
        {/* Scroll To Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className={`group w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-ivory-50/95 backdrop-blur-md border border-gold-500/55 text-obsidian-950 hover:bg-gold-400 hover:border-gold-400 hover:-translate-y-1 shadow-xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
            showScrollTop
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>

        {/* WhatsApp Button */}
        <div className="group flex items-center gap-2.5">
          <span className="hidden sm:inline-flex pointer-events-none opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 px-3.5 py-1.5 rounded-full bg-obsidian-950/95 border border-gold-400/45 text-ivory-50 text-[11px] tracking-[0.12em] uppercase font-semibold shadow-lg whitespace-nowrap">
            WhatsApp Trade Desk
          </span>

          <a
            href="https://wa.me/919825000108?text=Hello%20Chamunda%20Watch%20%26%20Jewellery%2C%20I%20would%20like%20to%20inquire%20about%20your%20collection."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Chamunda on WhatsApp"
            className="relative w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-emerald-900 border border-gold-400/65 text-ivory-50 hover:bg-emerald-800 hover:border-gold-300 hover:scale-110 transition-all duration-300 shadow-[0_12px_30px_-8px_rgba(8,61,44,0.6)] flex items-center justify-center"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-emerald-400/40 animate-ping opacity-25 pointer-events-none"
            />
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="w-6 h-6 text-ivory-50 relative z-10 transition-transform duration-300 group-hover:scale-105"
            >
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.57 0 11.92-5.34 11.92-11.91a11.84 11.84 0 0 0-3.47-8.41ZM12.07 21.79h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.88 9.88 0 0 1-1.51-5.24c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
            </svg>
          </a>
        </div>
      </div>
    </>
  );
}
