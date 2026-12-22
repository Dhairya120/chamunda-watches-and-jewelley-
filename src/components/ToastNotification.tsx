"use client";

import { CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function ToastNotification() {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div className="fixed bottom-20 right-5 sm:bottom-24 sm:right-24 z-50 max-w-sm rounded-2xl bg-obsidian-950 text-ivory-50 border border-gold-400/50 px-4 py-3.5 shadow-2xl flex items-start gap-3 animate-hero-slide">
      <CheckCircle2 className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
      <div>
        <p className="text-xs tracking-[0.12em] uppercase font-semibold text-gold-300">
          {toast.title}
        </p>
        {toast.subtitle && (
          <p className="text-xs text-ivory-200/85 mt-0.5">{toast.subtitle}</p>
        )}
      </div>
    </div>
  );
}
