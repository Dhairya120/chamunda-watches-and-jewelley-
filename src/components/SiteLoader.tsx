"use client";

import { Suspense, useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { ChamundaLoaderCrest } from "./ChamundaLoaderCrest";

function RouteProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams.toString()}`;
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    let fallbackTimer: number | undefined;

    const handleLinkClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank"
      ) {
        return;
      }

      try {
        const targetUrl = new URL(href, window.location.href);
        if (targetUrl.origin !== window.location.origin) return;
        if (
          targetUrl.pathname === window.location.pathname &&
          targetUrl.search === window.location.search
        ) {
          return;
        }
        setIsNavigating(true);
        if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
        fallbackTimer = window.setTimeout(() => setIsNavigating(false), 1800);
      } catch {
        // Ignore malformed URLs
      }
    };

    document.addEventListener("click", handleLinkClick);
    return () => {
      document.removeEventListener("click", handleLinkClick);
      if (fallbackTimer !== undefined) window.clearTimeout(fallbackTimer);
    };
  }, []);

  useEffect(() => {
    const finishTimer = window.setTimeout(() => {
      setIsNavigating(false);
    }, 180);
    return () => window.clearTimeout(finishTimer);
  }, [routeKey]);

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 inset-x-0 h-[2.5px] z-[95] pointer-events-none transition-opacity duration-300 ${
        isNavigating ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`h-full bg-gold-gradient transition-all duration-500 ease-out ${
          isNavigating ? "w-[86%]" : "w-full"
        }`}
      />
    </div>
  );
}

export function SiteLoader() {
  const [phase, setPhase] = useState<"loading" | "splitting" | "done">("loading");
  const [progressPercent, setProgressPercent] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      const fastCount = window.setTimeout(() => setProgressPercent(100), 20);
      const fastSplit = window.setTimeout(() => setPhase("splitting"), 80);
      const fastDone = window.setTimeout(() => setPhase("done"), 360);
      return () => {
        window.clearTimeout(fastCount);
        window.clearTimeout(fastSplit);
        window.clearTimeout(fastDone);
      };
    }

    let finished = false;
    let rafId = 0;
    let splitTimer: number | undefined;
    let doneTimer: number | undefined;
    const startTime = performance.now();
    const MIN_DISPLAY_MS = 1050;

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - startTime);
      const ratio = Math.max(0, Math.min(1, elapsed / MIN_DISPLAY_MS));
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgressPercent(Math.round(eased * 100));
      if (ratio < 1 && !finished) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    const triggerSplit = () => {
      if (finished) return;
      finished = true;
      const elapsed = Math.max(0, performance.now() - startTime);
      const waitMs = Math.max(0, MIN_DISPLAY_MS - elapsed);

      splitTimer = window.setTimeout(() => {
        setProgressPercent(100);
        setPhase("splitting");
        doneTimer = window.setTimeout(() => {
          setPhase("done");
        }, 700);
      }, waitMs);
    };

    if (document.readyState === "complete") {
      triggerSplit();
    } else {
      window.addEventListener("load", triggerSplit, { once: true });
    }

    const safetyTimer = window.setTimeout(triggerSplit, 1650);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("load", triggerSplit);
      if (splitTimer !== undefined) window.clearTimeout(splitTimer);
      if (doneTimer !== undefined) window.clearTimeout(doneTimer);
      window.clearTimeout(safetyTimer);
    };
  }, []);

  return (
    <>
      <Suspense fallback={null}>
        <RouteProgressBar />
      </Suspense>

      {phase !== "done" && (
        <div
          role="status"
          aria-label="Loading Chamunda Watch and Jewellery"
          className={`fixed inset-0 z-[100] overflow-hidden flex items-center justify-center ${
            phase === "splitting" ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          {/* Left Split Obsidian Velvet Showroom Curtain */}
          <div
            aria-hidden="true"
            className={`absolute inset-y-0 left-0 w-1/2 bg-obsidian-950 transform-gpu transition-transform duration-[680ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
              phase === "splitting"
                ? "-translate-x-full border-r border-gold-400/50"
                : "translate-x-0"
            }`}
          />

          {/* Right Split Obsidian Velvet Showroom Curtain */}
          <div
            aria-hidden="true"
            className={`absolute inset-y-0 right-0 w-1/2 bg-obsidian-950 transform-gpu transition-transform duration-[680ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
              phase === "splitting"
                ? "translate-x-full border-l border-gold-400/50"
                : "translate-x-0"
            }`}
          />

          {/* Quiet Spatial Corner Typography Anchors */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-6 sm:top-9 inset-x-6 sm:inset-x-12 flex items-center justify-between text-[10px] font-display tracking-[0.26em] uppercase transition-all duration-300 ${
              phase === "splitting" ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"
            }`}
          >
            <span className="text-ivory-200/55">Chamunda Atelier</span>
            <span className="text-gold-400/80">925 Silver · Horology</span>
          </div>

          {/* Centered Brand Logo & Luminous Crest Reveal */}
          <div
            className={`relative z-10 w-full flex justify-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              phase === "splitting"
                ? "opacity-0 scale-95 -translate-y-2"
                : "opacity-100 scale-100 translate-y-0"
            }`}
          >
            <ChamundaLoaderCrest variant="dark" />
          </div>

          {/* Bottom Brushed-Gold Architectural Filament Progress Track */}
          <div
            className={`absolute bottom-8 sm:bottom-12 inset-x-6 z-10 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              phase === "splitting"
                ? "opacity-0 translate-y-2"
                : "opacity-100 translate-y-0"
            }`}
          >
            <div className="max-w-xs sm:max-w-sm mx-auto space-y-2.5">
              <div className="h-[1.5px] w-full bg-ivory-200/15 overflow-hidden rounded-full">
                <div
                  style={{ width: `${progressPercent}%` }}
                  className="h-full bg-gold-gradient rounded-full"
                />
              </div>
              <div className="flex items-center justify-between text-[10px] font-display tracking-[0.24em] uppercase">
                <span className="text-ivory-200/55">Opening Showroom</span>
                <span className="text-gold-300 font-semibold tabular-nums">
                  {String(progressPercent).padStart(2, "0")}%
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
