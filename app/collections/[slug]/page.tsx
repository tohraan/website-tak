import type { Metadata } from "next";
import Link from "next/link";
import { COLLECTIONS, collectionProducts, getCollection } from "@/data/collections";
import { FRAME_SIZE, SITE, WA_MESSAGES, waLink } from "@/data/site";
import { JsonLd, itemListSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/page-metadata";
import { Breadcrumbs } from "@/components/content/Breadcrumbs";
import { ProductGrid } from "@/components/content/ProductGrid";

export const dynamicParams = false;

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCollection((await params).slug);
  if (!c) return {};
  return pageMetadata({
    ...c,
    path: `/collections/${c.slug}`,
    image: collectionProducts(c)[0].images[0],
  });
}

export default async function CollectionPage({ params }: Props) {
  const c = getCollection((await params).slug)!;
  const products = collectionProducts(c);
  const h2 = "font-headline font-semibold text-display-md text-black";
  const text = "font-body text-lg text-gray-600 mt-4";

  return (
    <>
      <JsonLd data={itemListSchema(products)} />
      <section className="ground-mist px-margin-mobile md:px-margin-desktop pt-28 md:pt-32 pb-16 md:pb-20 text-center">
        <Breadcrumbs
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Shop", path: "/catalog" },
            { name: c.airline, path: `/collections/${c.slug}` },
          ]}
        />
        <p className="eyebrow font-headline mt-12">{products.length} designs</p>
        <h1 className="font-headline font-semibold text-display-xl text-black mt-4 max-w-[18ch] mx-auto">
          {c.heading}
        </h1>
        <p className="font-body text-lg text-gray-600 mt-6 max-w-[56ch] mx-auto">{c.intro}</p>
      </section>

      <section className="bg-white px-margin-mobile md:px-margin-desktop pt-16 md:pt-24">
        <h2 className="sr-only">{c.airline} designs</h2>
        <ProductGrid products={products} priority />
      </section>

      <div className="bg-white px-margin-mobile md:px-margin-desktop py-20 md:py-28">
        <div className="max-w-[680px] mx-auto space-y-16">
          <section>
            <h2 className={h2}>The aircraft</h2>
            <p className={text}>{c.about}</p>
          </section>
          <section>
            <h2 className={h2}>Which design to choose</h2>
            <p className={text}>{c.giftNote}</p>
          </section>
          <section>
            <h2 className={h2}>Price, size and timing</h2>
            <p className={text}>
              Every design is {SITE.standardPriceAED} AED, or{" "}
              {SITE.standardPriceAED + SITE.customizationAddOnAED} AED with your own
              wording or background on the plaque. The frame is {FRAME_SIZE}, behind glass,
              and is ready {SITE.leadTime} after a {SITE.depositAED} AED deposit.
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mt-8">
              <a
                href={waLink(WA_MESSAGES.generic)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Order on WhatsApp
              </a>
              <Link href="/delivery-and-ordering" className="link-quiet font-headline">
                Delivery and ordering
              </Link>
              <Link href="/pilot-gifts" className="link-quiet font-headline">
                Pilot and aviation gifts
              </Link>
            </div>
          </section>
          <nav aria-label="Other collections">
            <h2 className={h2}>Other liveries</h2>
            <div className="flex flex-wrap gap-2 mt-6">
              {COLLECTIONS.filter((o) => o.slug !== c.slug).map((o) => (
                <Link key={o.slug} href={`/collections/${o.slug}`} className="chip">
                  {o.airline}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
