import { Product } from "@/types/store";

export const PRODUCTS: Product[] = [
  {
    id: "chamunda-sig-chain-01",
    slug: "chamunda-signature-faceted-silver-chain",
    sku: "CHM-SC-001",
    name: "Chamunda Signature Faceted 925 Silver Chain",
    subtitle: "Hand-Textured Diamond-Cut Links · S-Hook Heritage Clasp",
    category: "Silver Chains",
    badge: "Flagship Piece",
    isFlagship: true,
    metalOrCase: "925 Hallmarked Sterling Silver",
    purityOrMovement: "92.5% Pure Silver · Anti-Tarnish Rhodium Finish",
    claspOrStrap: "Traditional Artisan S-Hook Lock",
    origin: "Crafted by Master Silversmiths · Rajkot & Mumbai",
    retailPriceInr: 4850,
    compareAtPriceInr: 6200,
    minWholesaleQty: 5,
    wholesalePriceInr: 3790,
    wholesaleTiers: [
      { minQty: 5, label: "5+ Units (Boutique Lot)", discountPercent: 14 },
      { minQty: 10, label: "10+ Units (Retail Partner)", discountPercent: 22 },
      { minQty: 25, label: "25+ Units (Master Wholesaler)", discountPercent: 29 },
    ],
    rating: 4.9,
    reviewCount: 148,
    inStock: true,
    stockCount: 84,
    shortDescription:
      "Alternating diamond-cut cross-hatched oval links paired with an interlocking sculpted bridge and signature S-hook clasp.",
    description:
      "Our signature sterling silver chain balances bold masculine presence with refined daily wearability. Each link alternates between a precision diamond-cut cross-hatched facet and a mirror-beveled open arch, catching warm evening light from every angle. Finished with a hand-formed S-hook clasp and individually sealed for retail or wholesale dispatch.",
    highlights: [
      "925 BIS-grade sterling silver verified for purity and skin-safe nickel-free wear",
      "Cross-hatched micro-engraving reflects light without snagging knitwear or collars",
      "Available in single retail gift presentation or sealed wholesale poly-lots",
      "Complimentary ultrasonic re-polishing at Chamunda Watch & Jewellery",
    ],
    images: [
      {
        src: "/images/products/silver-chain-02.jpg",
        alt: "Chamunda Signature Faceted 925 Silver Chain draped on travertine marble pedestal",
        caption: "Editorial Travertine Display",
        isClientPhoto: true,
      },
      {
        src: "/images/products/silver-chain-03.jpg",
        alt: "Chamunda Signature 925 Silver Chain flat lay on emerald satin silk",
        caption: "Emerald Silk Contrast",
        isClientPhoto: true,
      },
      {
        src: "/images/products/silver-chain-04.jpg",
        alt: "Model wearing Chamunda Signature 925 Silver Chain over dark knitwear",
        caption: "On-Model Drape (22 inch)",
        isClientPhoto: true,
      },
      {
        src: "/images/products/silver-chain-01.jpg",
        alt: "Chamunda Silver Chain full view on champagne silk with fit preview",
        caption: "Champagne Silk Full Length",
        isClientPhoto: true,
      },
      {
        src: "/images/products/silver-chain-05.jpg",
        alt: "Chamunda Silver Chain isolated studio view showing clasp and link detailing",
        caption: "Studio Clasp & Link Spec",
        isClientPhoto: true,
      },
      {
        src: "/images/products/silver-chain-06.jpg",
        alt: "Actual sealed Chamunda wholesale poly-pouch packaging of silver chain",
        caption: "Sealed Dispatch Pouch",
        isClientPhoto: true,
      },
    ],
    variants: [
      { id: "18-in", label: '18" Collar', spec: "18 inches · ~22g · 4.5mm gauge", priceDeltaInr: 0, weightGrams: 22 },
      { id: "20-in", label: '20" Classic', spec: "20 inches · ~25g · 4.5mm gauge", priceDeltaInr: 550, weightGrams: 25 },
      { id: "22-in", label: '22" Signature', spec: "22 inches · ~28g · 4.5mm gauge", priceDeltaInr: 1100, weightGrams: 28 },
      { id: "24-in", label: '24" Statement', spec: "24 inches · ~32g · 4.5mm gauge", priceDeltaInr: 1750, weightGrams: 32 },
    ],
  },
  {
    id: "chamunda-watch-emerald-02",
    slug: "sovereign-emerald-fluted-gold-watch",
    sku: "CHM-WT-104",
    name: "Sovereign Emerald & Brushed Gold Watch",
    subtitle: "Fluted Sovereign Bezel · Sunburst Emerald Dial",
    category: "Luxury Watches",
    badge: "Collector's Edition",
    metalOrCase: "316L Stainless Steel · 18K Gold PVD Brushed Case",
    purityOrMovement: "Japanese Miyota Automatic Caliber · Sapphire Crystal",
    claspOrStrap: "Hand-Stitched Deep Emerald Alligator-Grain Leather",
    origin: "Assembled & Regulated by Chamunda Horology",
    retailPriceInr: 16500,
    compareAtPriceInr: 21000,
    minWholesaleQty: 3,
    wholesalePriceInr: 12900,
    wholesaleTiers: [
      { minQty: 3, label: "3+ Units (Showroom Edit)", discountPercent: 15 },
      { minQty: 6, label: "6+ Units (Retail Partner)", discountPercent: 22 },
      { minQty: 15, label: "15+ Units (Master Wholesaler)", discountPercent: 28 },
    ],
    rating: 4.9,
    reviewCount: 64,
    inStock: true,
    stockCount: 28,
    shortDescription:
      "Inspired by Chamunda's signature emerald-obsidian palette with a coin-edge fluted gold bezel and sunburst emerald dial.",
    description:
      "Designed to pair effortlessly with our sterling silver chains, the Sovereign Emerald dress watch pairs a rich forest-emerald sunburst dial with a warm brushed gold fluted bezel. Applied faceted baton indices catch ambient light beneath anti-reflective sapphire glass.",
    highlights: [
      "Scratch-resistant sapphire crystal with subtle anti-reflective coating",
      "50M water resistance with screw-down gold-fluted crown",
      "2-year Chamunda mechanical & movement warranty card included",
      "Supplied in velvet-lined walnut presentation box",
    ],
    images: [
      {
        src: "/images/products/watch-emerald-gold.jpg",
        alt: "Sovereign Emerald and Brushed Gold Watch on deep emerald satin silk",
        caption: "Emerald Satin Studio View",
      },
      {
        src: "/images/products/watch-ivory-dial.jpg",
        alt: "Companion watch detail showing brushed Chamunda metalwork",
        caption: "Sovereign Finish Pairing",
      },
    ],
    variants: [
      { id: "38mm", label: "38mm Dress", spec: "38mm case · 9.8mm slim profile", priceDeltaInr: 0 },
      { id: "41mm", label: "41mm Executive", spec: "41mm case · 10.4mm profile", priceDeltaInr: 1400 },
    ],
  },
  {
    id: "chamunda-watch-ivory-03",
    slug: "alabaster-ivory-dial-dress-watch",
    sku: "CHM-WT-108",
    name: "Alabaster Ivory Dial & Gold Baton Timepiece",
    subtitle: "Warm Cream Sunray Dial · Brushed Steel Bracelet",
    category: "Luxury Watches",
    badge: "Logo Palette Edit",
    metalOrCase: "Solid Brushed 316L Stainless Steel",
    purityOrMovement: "High-Precision Sweeping Quartz / Hybrid Caliber",
    claspOrStrap: "H-Link Integrated Steel Bracelet · Butterfly Clasp",
    origin: "Curated by Chamunda Watch & Jewellery",
    retailPriceInr: 12900,
    compareAtPriceInr: 15800,
    minWholesaleQty: 3,
    wholesalePriceInr: 9850,
    wholesaleTiers: [
      { minQty: 3, label: "3+ Units (Showroom Edit)", discountPercent: 14 },
      { minQty: 8, label: "8+ Units (Retail Partner)", discountPercent: 24 },
      { minQty: 20, label: "20+ Units (Master Wholesaler)", discountPercent: 30 },
    ],
    rating: 4.8,
    reviewCount: 92,
    inStock: true,
    stockCount: 45,
    shortDescription:
      "Warm ivory-cream dial matched directly to the Chamunda house aesthetic, accented by slim 18k gold baton markers.",
    description:
      "Understated luxury in pure architectural proportions. The Alabaster Dress Watch marries a finely brushed stainless steel oyster-style bracelet with a warm cream-ivory dial and razor-sharp gold baton hands—crafted to stack harmoniously beside 925 silver chains and kadas.",
    highlights: [
      "Color-matched warm ivory dial with brushed champagne gold indices",
      "Solid-link brushed steel bracelet with concealed deployment clasp",
      "Individually pressure-tested and gift-boxed for retail or wholesale",
    ],
    images: [
      {
        src: "/images/products/watch-ivory-dial.jpg",
        alt: "Alabaster Ivory Dial Dress Watch with gold markers on champagne silk",
        caption: "Champagne Silk Profile",
      },
      {
        src: "/images/products/watch-emerald-gold.jpg",
        alt: "Chamunda Luxury Horology Collection emerald dial companion",
        caption: "Collection Comparison",
      },
    ],
    variants: [
      { id: "38mm-steel", label: "38mm Classic", spec: "38mm case · 20mm lug width", priceDeltaInr: 0 },
      { id: "40mm-steel", label: "40mm Grand", spec: "40mm case · 20mm lug width", priceDeltaInr: 950 },
    ],
  },
  {
    id: "chamunda-bracelet-kada-05",
    slug: "artisan-faceted-silver-bracelet-kada-set",
    sku: "CHM-BK-202",
    name: "Artisan Faceted Silver Link Bracelet & Kada",
    subtitle: "Hand-Hammered 925 Kada · Diamond-Cut Curb Bracelet",
    category: "Bracelets & Kadas",
    badge: "Master Craft",
    metalOrCase: "925 Hallmarked Sterling Silver",
    purityOrMovement: "92.5% Pure Silver · Dual Hand-Hammered & Diamond-Cut Finish",
    claspOrStrap: "Solid Slip-On Kada & Heavy Curb Link Clasp",
    origin: "Hand-Forged in Gujarat · Chamunda Workshop",
    retailPriceInr: 6450,
    compareAtPriceInr: 8100,
    minWholesaleQty: 4,
    wholesalePriceInr: 4950,
    wholesaleTiers: [
      { minQty: 4, label: "4+ Pieces (Boutique Edit)", discountPercent: 15 },
      { minQty: 10, label: "10+ Pieces (Retail Partner)", discountPercent: 23 },
      { minQty: 20, label: "20+ Pieces (Master Wholesaler)", discountPercent: 29 },
    ],
    rating: 4.9,
    reviewCount: 73,
    inStock: true,
    stockCount: 38,
    shortDescription:
      "Matched wrist pairing combining a bold hand-hammered sterling silver kada with a diamond-cut curb link bracelet.",
    description:
      "Echoing the cross-hatched diamond-cut facets of our flagship Silver Chain, this wristwear duo pairs an heirloom hand-hammered 925 silver kada bangle with a substantial heavy curb link bracelet. Designed to balance luxury dress watches or stand alone as a statement wrist stack.",
    highlights: [
      "Matching diamond-cut facet engraving aligned with Chamunda Signature Chains",
      "Available individually (Link Bracelet or Kada) or as a matched Gift Set",
      "Heavy-gauge comfort-fit interior edge for all-day luxury wear",
    ],
    images: [
      {
        src: "/images/products/silver-bracelet-kada.jpg",
        alt: "Artisan Faceted 925 Silver Link Bracelet and Hand-Hammered Kada on Emerald Silk",
        caption: "Emerald Satin Wrist Stack",
      },
      {
        src: "/images/products/silver-chain-03.jpg",
        alt: "Matching Chamunda Signature Silver Chain on Emerald Silk",
        caption: "Matching Neck Chain Texture",
      },
    ],
    variants: [
      { id: "bracelet-only", label: "Link Bracelet (8.5\")", spec: "8.5 inches · ~24g", priceDeltaInr: -1800, weightGrams: 24 },
      { id: "kada-only", label: "Hammered Kada (2.8)", spec: "2.8 size · ~32g", priceDeltaInr: -1100, weightGrams: 32 },
      { id: "full-duo-set", label: "Matched Duo Set", spec: "Bracelet + Kada · ~56g", priceDeltaInr: 0, weightGrams: 56 },
    ],
  },
  {
    id: "chamunda-wholesale-lot-04",
    slug: "wholesale-10pc-silver-chain-master-lot",
    sku: "CHM-WH-010",
    name: "Wholesale 10-Piece Box — Signature Silver Chain",
    subtitle: "Sealed Retail-Ready Pouches · Direct Wholesaler Margin",
    category: "Wholesale Lots",
    badge: "Trade Bestseller",
    metalOrCase: "925 Hallmarked Sterling Silver (10 Sealed Units)",
    purityOrMovement: "92.5% Certified Purity · Batch Assay Report Included",
    claspOrStrap: "Individually Tagged & Sealed Zip-Poly Pouches",
    origin: "Direct from Chamunda Wholesale Vault",
    retailPriceInr: 38900,
    compareAtPriceInr: 48500,
    minWholesaleQty: 1,
    wholesalePriceInr: 34900,
    wholesaleTiers: [
      { minQty: 2, label: "2+ Lots (20 Chains)", discountPercent: 8 },
      { minQty: 5, label: "5+ Lots (50 Chains)", discountPercent: 14 },
      { minQty: 10, label: "10+ Lots (100 Chains)", discountPercent: 19 },
    ],
    rating: 5.0,
    reviewCount: 41,
    inStock: true,
    stockCount: 19,
    shortDescription:
      "Ready-for-counter assortment of 10 Chamunda Signature Diamond-Cut 925 Silver Chains, individually sealed with purity verification.",
    description:
      "Built exclusively for jewellery showrooms, boutique retailers, and gifting curators. Each master box contains 10 individually sealed Chamunda Signature Faceted 925 Silver Chains in fast-moving collar and signature lengths, complete with display-ready SKU tags and Chamunda wholesale purity documentation.",
    highlights: [
      "Over 28% net margin vs. suggested retail MRP (₹4,850–₹5,950/pc)",
      "Every unit individually sealed in anti-tarnish zip pouches (as pictured)",
      "Pan-India insured armored courier dispatch within 24 business hours",
      "GST invoice provided for 100% input tax credit compliance",
    ],
    images: [
      {
        src: "/images/products/silver-chain-06.jpg",
        alt: "Sealed wholesale poly-pouch packaging of Chamunda 925 Silver Chain",
        caption: "Real Sealed Wholesale Pouch",
        isClientPhoto: true,
      },
      {
        src: "/images/products/silver-chain-05.jpg",
        alt: "Studio flat-lay inspection of each chain in the wholesale lot",
        caption: "Individual Chain Inspection",
        isClientPhoto: true,
      },
      {
        src: "/images/products/silver-chain-03.jpg",
        alt: "Showroom display presentation on emerald silk",
        caption: "Counter Display Look",
        isClientPhoto: true,
      },
      {
        src: "/images/products/silver-chain-01.jpg",
        alt: "Champagne satin catalog presentation",
        caption: "Catalog Sheet Reference",
        isClientPhoto: true,
      },
    ],
    variants: [
      { id: "assorted-10", label: "Assorted (18–22 in)", spec: "4×18\", 4×20\", 2×22\" · ~248g total", priceDeltaInr: 0, weightGrams: 248 },
      { id: "all-20-10", label: "10× 20\" Classic", spec: "All 20 inch · ~250g total", priceDeltaInr: 1600, weightGrams: 250 },
      { id: "all-22-10", label: "10× 22\" Signature", spec: "All 22 inch · ~280g total", priceDeltaInr: 4200, weightGrams: 280 },
    ],
  },
  {
    id: "chamunda-gift-suite-06",
    slug: "chamunda-sovereign-watch-silver-chain-suite",
    sku: "CHM-GS-301",
    name: "Chamunda Sovereign Gift Suite — Chain & Watch",
    subtitle: "925 Faceted Silver Chain · Ivory Dial Steel Timepiece",
    category: "Silver Chains",
    badge: "Curated Pairing",
    metalOrCase: "925 Hallmarked Silver + 316L Brushed Steel Watch",
    purityOrMovement: "92.5% Sterling Chain + Sweeping Horology Caliber",
    claspOrStrap: "Artisan S-Hook Lock + Butterfly Steel Deployment",
    origin: "Assembled by Chamunda Watch & Jewellery",
    retailPriceInr: 16900,
    compareAtPriceInr: 19650,
    minWholesaleQty: 3,
    wholesalePriceInr: 13450,
    wholesaleTiers: [
      { minQty: 3, label: "3+ Suites (Boutique Gifting)", discountPercent: 14 },
      { minQty: 6, label: "6+ Suites (Retail Partner)", discountPercent: 20 },
      { minQty: 12, label: "12+ Suites (Corporate / Showroom)", discountPercent: 26 },
    ],
    rating: 4.9,
    reviewCount: 37,
    inStock: true,
    stockCount: 24,
    shortDescription:
      "Complete Chamunda signature pairing uniting our 22\" Faceted 925 Silver Chain with the Alabaster Ivory Dial timepiece.",
    description:
      "Designed for milestone celebrations, festive gifting, and signature showroom displays. This curated Chamunda house suite pairs our bestselling diamond-cut 925 sterling silver chain with the warm ivory-dial brushed steel timepiece inside a custom velvet-lined presentation chest.",
    highlights: [
      "Save ₹2,750 compared to purchasing the chain and timepiece separately",
      "Both pieces matched in warm champagne-ivory & sterling brilliance",
      "Supplied in dual-compartment Chamunda velvet presentation box",
    ],
    images: [
      {
        src: "/images/products/silver-chain-01.jpg",
        alt: "Chamunda Signature 925 Silver Chain on Champagne Silk",
        caption: "925 Chain on Champagne Silk",
        isClientPhoto: true,
      },
      {
        src: "/images/products/watch-ivory-dial.jpg",
        alt: "Paired Alabaster Ivory Dial Dress Watch",
        caption: "Companion Ivory Dial Watch",
      },
      {
        src: "/images/products/silver-chain-04.jpg",
        alt: "On-model fit preview of the included 925 silver chain",
        caption: "On-Model Chain Fit",
        isClientPhoto: true,
      },
    ],
    variants: [
      { id: "suite-20-38", label: '20" Chain + 38mm', spec: '20" (~25g) chain + 38mm watch', priceDeltaInr: 0, weightGrams: 25 },
      { id: "suite-22-40", label: '22" Chain + 40mm', spec: '22" (~28g) chain + 40mm watch', priceDeltaInr: 1450, weightGrams: 28 },
    ],
  },
];

export const CATEGORIES: { name: string; slug: string; countLabel: string; image: string; tagline: string }[] = [
  {
    name: "Silver Chains",
    slug: "Silver Chains",
    countLabel: "925 Hallmarked",
    image: "/images/products/silver-chain-02.jpg",
    tagline: "Diamond-cut textured links & traditional clasps",
  },
  {
    name: "Luxury Watches",
    slug: "Luxury Watches",
    countLabel: "House Horology",
    image: "/images/products/watch-emerald-gold.jpg",
    tagline: "Emerald & ivory dial dress timepieces",
  },
  {
    name: "Bracelets & Kadas",
    slug: "Bracelets & Kadas",
    countLabel: "Hand-Forged 925",
    image: "/images/products/silver-bracelet-kada.jpg",
    tagline: "Hammered kadas & heavy faceted curb links",
  },
  {
    name: "Wholesale Lots",
    slug: "Wholesale Lots",
    countLabel: "Trade & B2B",
    image: "/images/products/silver-chain-06.jpg",
    tagline: "Sealed showroom boxes with GST billing",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
