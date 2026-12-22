import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, PRODUCTS } from "@/data/products";
import { ProductDetailClient } from "./ProductDetailClient";
import { assetSrc } from "@/lib/assets";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Piece Not Found" };
  }

  return {
    title: product.name,
    description: `${product.shortDescription} SKU ${product.sku}. Available for individual collectors and wholesale partners.`,
    openGraph: {
      title: `${product.name} | Chamunda Watch & Jewellery`,
      description: product.shortDescription,
      images: product.images[0]
        ? [
            {
              url: product.images[0].src,
              width: 1080,
              height: 1080,
              alt: product.images[0].alt,
            },
          ]
        : undefined,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.shortDescription,
    image: product.images.map((img) => assetSrc(img.src)),
    brand: {
      "@type": "Brand",
      name: "Chamunda Watch & Jewellery",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.retailPriceInr,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <ProductDetailClient product={product} related={related} />
    </>
  );
}
