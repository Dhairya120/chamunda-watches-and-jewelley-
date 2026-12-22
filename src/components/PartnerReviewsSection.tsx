import Image from "next/image";
import { Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { assetSrc } from "@/lib/assets";

interface ReviewItem {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

const COLUMN_ONE: ReviewItem[] = [
  {
    name: "Rajeshwari Jewellers · Surat",
    role: "Wholesale Trade Partner (12+ Lots)",
    quote:
      "The diamond-cut cross-hatch finish on Chamunda's 925 silver chains turns immediately on our display counter. Every pouch arrives sealed, accurately weighed, and hallmarked.",
    avatar: "/images/avatars/rajeshwari.jpg",
  },
  {
    name: "Devansh Shah · Ahmedabad",
    role: "Verified Collector",
    quote:
      "Ordered the 22-inch signature silver chain—the facets catch light effortlessly and the S-hook clasp feels solid and comfortable for daily wear.",
    avatar: "/images/avatars/devansh.jpg",
  },
  {
    name: "Mahalaxmi Silver House · Jaipur",
    role: "Showroom Partner",
    quote:
      "Transparent gram weights and clean GST billing make restocking silver chains effortless for our regional counters.",
    avatar: "/images/avatars/mahalaxmi.jpg",
  },
];

const COLUMN_TWO: ReviewItem[] = [
  {
    name: "Aarav Mehta · Mumbai",
    role: "Verified Collector",
    quote:
      "Bought the 22-inch signature silver chain alongside the Ivory Dial timepiece. The cream-and-gold presentation feels genuinely bespoke—zero tarnish even after months of wear.",
    avatar: "/images/avatars/aarav.jpg",
  },
  {
    name: "Shree Ambika Ornaments · Vadodara",
    role: "Retail Partner",
    quote:
      "Chamunda's 10-piece assorted silver chain box sold out within ten days on our front counter. Customers specifically love the cross-hatched diamond cut.",
    avatar: "/images/avatars/ambika.jpg",
  },
  {
    name: "Vikramaditya Kapoor · New Delhi",
    role: "Timepiece Collector",
    quote:
      "The Sovereign Emerald fluted watch looks twice its price on the wrist—matches the warm gold aesthetic of the house crest beautifully.",
    avatar: "/images/avatars/vikramaditya.jpg",
  },
];

const COLUMN_THREE: ReviewItem[] = [
  {
    name: "Kiran Gold & Silver Emporium · Rajkot",
    role: "Master Retailer",
    quote:
      "Finally a wholesaler who pairs traditional craftsmanship with modern luxury branding. Their 10-piece assorted boxes give us unbeatable margins and happy repeat customers.",
    avatar: "/images/avatars/kiran.jpg",
  },
  {
    name: "Neha & Rohan Patel · Pune",
    role: "Gift Suite Buyers",
    quote:
      "Gifted the Sovereign Watch & 925 Silver Chain suite for an anniversary—the presentation chest and matching gold-ivory detailing were unforgettable.",
    avatar: "/images/avatars/neha-rohan.jpg",
  },
  {
    name: "Swastik Bullion & Jewels · Indore",
    role: "Wholesale Distributor",
    quote:
      "Fast 24-hour insured parcel dispatch and consistent 925 hallmark purity across every single batch we have ordered.",
    avatar: "/images/avatars/swastik.jpg",
  },
];

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <div className="pb-5">
      <article className="p-6 rounded-3xl bg-ivory-50 border border-ivory-300 luxury-card-shadow hover:border-gold-400 transition-colors space-y-4">
        <div className="flex gap-1 text-gold-500">
          {Array.from({ length: 5 }).map((_, starIdx) => (
            <Star key={starIdx} className="w-3.5 h-3.5 fill-gold-500" />
          ))}
        </div>
        <p className="text-sm text-obsidian-700 leading-relaxed italic">
          &ldquo;{review.quote}&rdquo;
        </p>
        <div className="pt-3 border-t border-ivory-200 flex items-center gap-3.5">
          <div className="relative w-11 h-11 rounded-full overflow-hidden border border-gold-500/45 bg-ivory-200 shrink-0 shadow-sm">
            <Image
              src={assetSrc(review.avatar)}
              alt={review.name}
              fill
              sizes="44px"
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <p className="font-serif text-lg font-semibold text-obsidian-950 leading-snug truncate">
              {review.name}
            </p>
            <p className="text-[10px] uppercase tracking-[0.14em] text-gold-600 font-semibold mt-0.5 truncate">
              {review.role}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}

export function PartnerReviewsSection() {
  return (
    <section className="py-16 sm:py-20 bg-ivory-100/85 border-b border-ivory-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <p className="font-display text-xs tracking-[0.24em] uppercase text-gold-600 font-semibold">
              Trusted Across Showrooms &amp; Collectors
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-obsidian-950">
              Words From Our Partners
            </h2>
            <div className="flex justify-center pt-1">
              <span className="animate-rule-center block h-[2px] w-24 rounded-full bg-gold-gradient" />
            </div>
          </div>
        </Reveal>

        {/* 3-Column Alternating Vertical Marquee Viewport (Col 1 Up, Col 2 Down, Col 3 Up) */}
        <div className="relative h-[430px] sm:h-[470px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-full">
            {/* Column 1: Goes UP */}
            <div className="reviews-column h-full overflow-hidden">
              <div className="flex flex-col animate-vertical-up">
                {[...COLUMN_ONE, ...COLUMN_ONE].map((item, idx) => (
                  <ReviewCard key={`col1-${item.name}-${idx}`} review={item} />
                ))}
              </div>
            </div>

            {/* Column 2: Goes DOWN */}
            <div className="reviews-column hidden md:block h-full overflow-hidden">
              <div className="flex flex-col animate-vertical-down">
                {[...COLUMN_TWO, ...COLUMN_TWO].map((item, idx) => (
                  <ReviewCard key={`col2-${item.name}-${idx}`} review={item} />
                ))}
              </div>
            </div>

            {/* Column 3: Goes UP */}
            <div className="reviews-column hidden lg:block h-full overflow-hidden">
              <div className="flex flex-col animate-vertical-up">
                {[...COLUMN_THREE, ...COLUMN_THREE].map((item, idx) => (
                  <ReviewCard key={`col3-${item.name}-${idx}`} review={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
