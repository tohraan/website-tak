import type { MetadataRoute } from "next";
import { COLLECTIONS, collectionProducts } from "@/data/collections";
import { LANDINGS } from "@/data/landing";
import { PRODUCTS } from "@/data/products";
import { SITE_URL } from "@/data/site";

// The day the words on these pages last changed. Edit it when they do, and not
// before: search engines stop trusting a date that moves on every deploy.
const PAGES_UPDATED = "2026-12-18";
const PRODUCTS_UPDATED = "2026-12-18";

// Public, indexable pages only. `/cart` is per-visitor state, and `/api/*` is
// excluded by robots.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${SITE_URL}${path}`;
  return [
    ...["", "/catalog", "/corporate", "/our-story"].map((path) => ({
      url: url(path),
      lastModified: PAGES_UPDATED,
    })),
    ...LANDINGS.map((l) => ({ url: url(l.path), lastModified: l.updated })),
    ...COLLECTIONS.map((c) => ({
      url: url(`/collections/${c.slug}`),
      lastModified: c.updated,
      images: collectionProducts(c).map((p) => url(p.images[0])),
    })),
    ...PRODUCTS.map((p) => ({
      url: url(`/product/${p.slug}`),
      lastModified: PRODUCTS_UPDATED,
      images: p.images.map(url),
    })),
  ];
}
