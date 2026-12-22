import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cinzel/400.css";
import "@fontsource/cinzel/600.css";
import "@fontsource/cinzel/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { SearchModal } from "@/components/SearchModal";
import { ToastNotification } from "@/components/ToastNotification";
import { FloatingActions } from "@/components/FloatingActions";
import { SiteLoader } from "@/components/SiteLoader";
import { assetSrc } from "@/lib/assets";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://chamundawatchjewellery.com";

export const viewport: Viewport = {
  themeColor: "#171C19",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Chamunda Watch & Jewellery",
    default: "Chamunda | Wholesaler — Luxury Watch & 925 Silver Jewellery",
  },
  description:
    "Official storefront of Chamunda Watch & Jewellery. Discover BIS 925 hallmarked diamond-cut silver chains, hand-hammered kadas, sovereign watches, and direct wholesale trade lots.",
  keywords: [
    "925 sterling silver chain",
    "silver chain wholesaler India",
    "Chamunda Watch and Jewellery",
    "BIS 925 hallmarked silver",
    "mens silver kada bracelet",
    "luxury watches emerald dial",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Chamunda Watch & Jewellery",
    title: "Chamunda | Wholesaler — Luxury Watch & 925 Silver Jewellery",
    description:
      "BIS 925 hallmarked diamond-cut sterling silver chains, artisanal kadas, and sovereign timepieces for collectors and showrooms.",
    images: [
      {
        url: "/images/products/silver-chain-02.jpg",
        width: 1080,
        height: 1080,
        alt: "Chamunda Signature Faceted 925 Silver Chain",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chamunda | Wholesaler — Luxury Watch & 925 Silver Jewellery",
    description:
      "BIS 925 hallmarked diamond-cut sterling silver chains, kadas, and luxury watches.",
    images: ["/images/products/silver-chain-02.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: assetSrc("/images/chamunda-monogram.png"),
    apple: assetSrc("/images/chamunda-monogram.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-ivory-50 text-obsidian-900 selection:bg-gold-300/40 selection:text-obsidian-950"
      >
        <StoreProvider>
          <SiteLoader />
          <AnnouncementBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <WishlistDrawer />
          <SearchModal />
          <FloatingActions />
          <ToastNotification />
        </StoreProvider>
      </body>
    </html>
  );
}
