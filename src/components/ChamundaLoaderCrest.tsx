import Image from "next/image";
import { assetSrc } from "@/lib/assets";

interface ChamundaLoaderCrestProps {
  variant?: "dark" | "light";
  tagline?: string;
}

export function ChamundaLoaderCrest({
  variant = "dark",
  tagline = "Crafted in 925 Sterling Silver & Sovereign Time",
}: ChamundaLoaderCrestProps) {
  const isDark = variant === "dark";
  const logoSrc = isDark
    ? "/images/chamunda-logo-light.png"
    : "/images/chamunda-logo-transparent.png";

  return (
    <div className="flex flex-col items-center justify-center text-center select-none w-full max-w-md px-4">
      {/* Delicate Architectural Diamond Divider */}
      <div className="flex items-center gap-3 mb-6" aria-hidden="true">
        <span
          className={`h-[1px] w-10 sm:w-14 bg-gradient-to-r from-transparent ${
            isDark ? "to-gold-400/75" : "to-gold-500/75"
          }`}
        />
        <span
          className={`w-1.5 h-1.5 rotate-45 border ${
            isDark ? "border-gold-400" : "border-gold-600"
          }`}
        />
        <span
          className={`h-[1px] w-10 sm:w-14 bg-gradient-to-l from-transparent ${
            isDark ? "to-gold-400/75" : "to-gold-500/75"
          }`}
        />
      </div>

      {/* Luminous Official Brand Logo with Satin Glint Sweep */}
      <div className="relative overflow-hidden py-2 px-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-gold-300/25 to-transparent animate-overlay-beam"
        />
        <Image
          src={assetSrc(logoSrc)}
          alt="Chamunda Wholesaler Watch & Jewellery"
          width={720}
          height={163}
          loading="eager"
          className="h-14 sm:h-[68px] w-auto object-contain mx-auto animate-hero-stagger-1"
        />
      </div>

      {/* Editorial Serif Tagline */}
      <p
        className={`mt-4 font-serif italic text-base sm:text-lg tracking-wide animate-hero-stagger-2 ${
          isDark ? "text-ivory-200/80" : "text-obsidian-700"
        }`}
      >
        {tagline}
      </p>

      {/* Bottom Ornament Rule */}
      <div
        aria-hidden="true"
        className={`mt-6 h-[1px] w-24 bg-gradient-to-r from-transparent ${
          isDark ? "via-gold-400/50" : "via-gold-500/55"
        } to-transparent animate-rule-center`}
      />
    </div>
  );
}
