import { pageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { COLLECTIONS } from "@/data/collections";
import { SITE } from "@/data/site";
import { JsonLd, itemListSchema } from "@/lib/schema";
import { AIRLINE_COUNT, PRODUCTS } from "@/data/products";
import { CatalogClient } from "@/components/catalog/CatalogClient";

export const metadata = pageMetadata({
  title: "Framed Aircraft Models: All Designs",
  description:
    `Shop ${PRODUCTS.length} framed die-cast aircraft models in ${AIRLINE_COUNT} liveries, including Emirates, Etihad, Saudia and Concorde. ${SITE.standardPriceAED} AED, made to order in Dubai.`,
  path: "/catalog",
  image: "/opengraph-image.png",
});

export default function CatalogPage() {
  return (
    <>
      <JsonLd data={itemListSchema(PRODUCTS)} />
      <CatalogClient />
      <nav
        aria-label="Shop by livery"
        className="bg-white px-margin-mobile md:px-margin-desktop pb-28 text-center"
      >
        <h2 className="font-headline font-semibold text-display-md text-black">
          Compare designs by livery
        </h2>
        <div className="flex flex-wrap justify-center gap-2 mt-8">
          {COLLECTIONS.map((c) => (
            <Link key={c.slug} href={`/collections/${c.slug}`} className="chip">
              {c.airline}
            </Link>
          ))}
        </div>
        <Link href="/pilot-gifts" className="link-quiet font-headline mt-10">
          Choosing a gift? Start here
        </Link>
      </nav>
    </>
  );
}
