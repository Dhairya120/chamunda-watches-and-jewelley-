"use client";

import React from "react";
import { X } from "lucide-react";
import { useOverlayBehavior } from "@/hooks/useOverlayBehavior";

interface LuxurySideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  title: string;
  subtitle: string;
  closeLabel: string;
  headerBadge: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function LuxurySideDrawer({
  isOpen,
  onClose,
  ariaLabel,
  title,
  subtitle,
  closeLabel,
  headerBadge,
  children,
  footer,
}: LuxurySideDrawerProps) {
  useOverlayBehavior(isOpen, onClose);

  return (
    <div
      role="dialog"
      aria-modal={isOpen}
      aria-hidden={!isOpen}
      aria-label={ariaLabel}
      className={`fixed inset-0 z-50 flex justify-end p-2.5 sm:p-4 overflow-hidden transition-[visibility] duration-[600ms] ${
        isOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
      }`}
    >
      {/* Clean Soft-Blurred Backdrop */}
      <div
        className={`fixed inset-0 bg-obsidian-950/55 backdrop-blur-[8px] transition-opacity duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-y-0 right-0 w-[34rem] bg-[radial-gradient(circle_at_85%_40%,rgba(204,159,58,0.16),transparent_68%)] transition-all duration-[650ms] ease-out ${
            isOpen ? "opacity-100 scale-100" : "opacity-0 scale-90"
          }`}
        />
      </div>

      {/* Floating Rounded Ivory Vault Sheet */}
      <aside
        className={`relative w-full max-w-[27.5rem] h-full bg-ivory-50 text-obsidian-900 rounded-2xl sm:rounded-3xl flex flex-col shadow-[0_28px_80px_-16px_rgba(12,18,14,0.48)] border border-gold-400/35 overflow-hidden transform-gpu ${
          isOpen ? "luxury-drawer-open" : "luxury-drawer-closed"
        }`}
      >
        {/* Subtle One-Shot Champagne Glint Sweep */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 z-30 bg-gradient-to-r from-transparent via-white/35 to-transparent ${
            isOpen ? "animate-overlay-beam" : "opacity-0"
          }`}
        />

        {/* Header */}
        <div className="relative px-6 py-5 flex items-center justify-between gap-3 bg-ivory-100/75">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative shrink-0">
              {isOpen && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-full border border-gold-400/65 animate-ring-burst"
                />
              )}
              <span className="relative w-10 h-10 rounded-full bg-obsidian-900 border border-gold-500/45 flex items-center justify-center shadow-sm">
                {headerBadge}
              </span>
            </div>

            <div className="min-w-0">
              <h2
                className={`font-serif text-[22px] leading-tight font-semibold text-obsidian-900 ${
                  isOpen ? "animate-clip-wipe" : "opacity-0"
                }`}
              >
                {title}
              </h2>
              <p
                className={`text-[11px] uppercase tracking-[0.14em] text-obsidian-500 mt-0.5 transition-all duration-500 ${
                  isOpen
                    ? "opacity-100 translate-y-0 delay-150"
                    : "opacity-0 translate-y-1 delay-0"
                }`}
              >
                {subtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-ivory-200/80 text-obsidian-700 hover:text-obsidian-950 transition-all duration-300 hover:rotate-90 active:scale-90 cursor-pointer shrink-0"
            aria-label={closeLabel}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Clean Expanding Gold Header Divider */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-0 left-6 right-6 h-[1px] bg-gradient-to-r from-gold-500/50 via-gold-400/35 to-transparent origin-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isOpen ? "scale-x-100 delay-150" : "scale-x-0 delay-0"
            }`}
          />
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {children}
        </div>

        {/* Footer */}
        {footer}
      </aside>
    </div>
  );
}

/** Minimal orbital gold crescent medallion for empty drawer states. */
export function LuxuryEmptyCrest({
  isOpen,
  icon,
}: {
  isOpen: boolean;
  icon: React.ReactNode;
}) {
  return (
    <div
      className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-[650ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
        isOpen ? "opacity-100 scale-100 delay-150" : "opacity-0 scale-75 delay-0"
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-1 rounded-full bg-gold-300/20 blur-lg"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-gold-400/25 border-t-gold-600/80 animate-spin-slow"
      />
      <span className="relative w-16 h-16 rounded-full bg-ivory-100 border border-gold-400/45 flex items-center justify-center shadow-[0_8px_24px_-8px_rgba(204,159,58,0.28)] animate-float-gentle">
        {icon}
      </span>
    </div>
  );
}
