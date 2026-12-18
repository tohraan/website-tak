import type { Product } from "@/data/products";
import { SITE, SITE_URL, VISIBLE_PHONE } from "@/data/site";

// Structured data, built from the same data the pages render. Rule: never put
// anything here that the page itself does not say. That is why there are no
// ratings, no shipping rates and no returns policy.

type Json = Record<string, unknown>;

const url = (path: string) => `${SITE_URL}${path}`;
const ORG_ID = url("/#organization");

export function JsonLd({ data }: { data: Json | Json[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationSchema: Json = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  "@id": ORG_ID,
  name: SITE.name,
  alternateName: SITE.shortName,
  url: SITE_URL,
  logo: url("/icon.png"),
  description:
    "Dubai studio that hand-assembles framed die-cast aircraft models to order, as gifts for pilots, cabin crew and aviation enthusiasts.",
  address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: VISIBLE_PHONE,
    url: url("/delivery-and-ordering"),
  },
  sameAs: [SITE.instagramUrl],
};

export const websiteSchema: Json = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  alternateName: SITE.shortName,
  url: SITE_URL,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
};

const cm = (value: number): Json => ({ "@type": "QuantitativeValue", value, unitCode: "CMT" });

export function productSchema(product: Product): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.blurb,
    image: product.images.map(url),
    url: url(`/product/${product.slug}`),
    sku: product.slug,
    category: "Aviation gifts",
    brand: { "@type": "Brand", name: SITE.name },
    width: cm(SITE.frameCm.width),
    height: cm(SITE.frameCm.height),
    depth: cm(SITE.frameCm.depth),
    offers: {
      "@type": "Offer",
      url: url(`/product/${product.slug}`),
      price: SITE.standardPriceAED,
      priceCurrency: "AED",
      // Made to order, but Google has no such value; every design can be bought now.
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": ORG_ID, "@type": "Organization", name: SITE.name },
    },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: url(c.path),
    })),
  };
}

export function itemListSchema(products: Product[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: url(`/product/${p.slug}`),
    })),
  };
}

export function articleSchema(a: {
  title: string;
  description: string;
  path: string;
  image: string;
  published: string;
  updated: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    image: url(a.image),
    datePublished: a.published,
    dateModified: a.updated,
    author: { "@id": ORG_ID, "@type": "Organization", name: SITE.name, url: SITE_URL },
    publisher: { "@id": ORG_ID, "@type": "Organization", name: SITE.name },
    mainEntityOfPage: url(a.path),
  };
}
