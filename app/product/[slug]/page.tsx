import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, getProduct, productAlt, productTitle } from "@/data/products";
import { collectionFor } from "@/data/collections";
import { SITE } from "@/data/site";
import { JsonLd, breadcrumbSchema, productSchema } from "@/lib/schema";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: productTitle(product),
    description: `${product.blurb} ${SITE.standardPriceAED} AED, made in Dubai.`,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_AE",
      url: `/product/${product.slug}`,
      title: product.name,
      description: product.blurb,
      // The product photo, not the generic brand card — this is what a
      // recipient sees in the WhatsApp preview when the order link is sent.
      images: [{ url: product.images[0], alt: productAlt(product) }],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.blurb,
      images: [product.images[0]],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const collection = collectionFor(product);
  return (
    <>
      <JsonLd
        data={[
          productSchema(product),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Shop", path: "/catalog" },
            ...(collection
              ? [{ name: collection.airline, path: `/collections/${collection.slug}` }]
              : []),
            { name: product.name, path: `/product/${product.slug}` },
          ]),
        ]}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
