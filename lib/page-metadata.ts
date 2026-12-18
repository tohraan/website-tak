import type { Metadata } from "next";
import { getLanding } from "@/data/landing";
import { getProduct } from "@/data/products";
import { SITE } from "@/data/site";

/** Title, description, canonical and share card for a content page. */
export function pageMetadata(p: {
  title: string;
  description: string;
  path: string;
  image: string;
}): Metadata {
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_AE",
      url: p.path,
      title: p.title,
      description: p.description,
      images: [{ url: p.image, alt: p.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.title,
      description: p.description,
      images: [p.image],
    },
  };
}

export function landingMetadata(path: string): Metadata {
  const page = getLanding(path);
  if (!page) return {};
  return pageMetadata({ ...page, image: getProduct(page.picks.slugs[0])!.images[0] });
}
