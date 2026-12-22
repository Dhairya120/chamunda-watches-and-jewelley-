import Image from "next/image";
import Link from "next/link";
import { assetSrc } from "@/lib/assets";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const src =
    variant === "light"
      ? "/images/chamunda-logo-light.png"
      : "/images/chamunda-logo-transparent.png";

  const heightClass =
    size === "sm"
      ? "h-9 sm:h-11"
      : size === "lg"
      ? "h-12 sm:h-14 lg:h-16"
      : "h-9 sm:h-10 xl:h-[52px]";

  return (
    <Link
      href="/"
      aria-label="Chamunda Wholesaler Watch & Jewellery — Home"
      className={`inline-flex items-center shrink-0 select-none transition-opacity hover:opacity-90 ${className}`}
    >
      <Image
        src={assetSrc(src)}
        alt="Chamunda Wholesaler Watch & Jewellery"
        width={720}
        height={163}
        loading={variant === "dark" ? "eager" : "lazy"}
        className={`${heightClass} w-auto object-contain`}
      />
    </Link>
  );
}
