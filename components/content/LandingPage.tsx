import Link from "next/link";
import { FACTS, getLanding, type LandingSection } from "@/data/landing";
import { getProduct } from "@/data/products";
import { WA_MESSAGES, waLink } from "@/data/site";
import { JsonLd, articleSchema, type Crumb } from "@/lib/schema";
import { Breadcrumbs } from "./Breadcrumbs";
import { ProductGrid } from "./ProductGrid";

const h2 = "font-headline font-semibold text-display-md text-black";
const cell = "py-3 pr-4 align-top border-b border-gray-200";

function Section({ section }: { section: LandingSection }) {
  const List = section.ordered ? "ol" : "ul";
  return (
    <section>
      <h2 className={h2}>{section.heading}</h2>
      {section.body?.map((p) => (
        <p key={p} className="font-body text-lg text-gray-600 mt-4">
          {p}
        </p>
      ))}
      {section.list && (
        <List className="mt-6 border-t border-gray-200">
          {section.list.map((item, i) => (
            <li key={item.term} className="py-4 border-b border-gray-200">
              <p className="font-headline text-black">
                {section.ordered && <span className="text-gray-600">{i + 1}. </span>}
                {item.href ? (
                  <Link href={item.href} className="underline underline-offset-4 hover:text-gray-600">
                    {item.term}
                  </Link>
                ) : (
                  item.term
                )}
              </p>
              <p className="font-body text-gray-600 mt-1">{item.text}</p>
            </li>
          ))}
        </List>
      )}
      {section.table && (
        // Focusable so a keyboard can scroll it on a narrow screen.
        <div className="overflow-x-auto mt-6" tabIndex={0} role="region" aria-label={section.heading}>
          <table className="w-full min-w-[560px] text-left font-body text-gray-600 border-t border-gray-200">
            <thead>
              <tr>
                {section.table.head.map((h) => (
                  <th key={h} scope="col" className={`${cell} font-headline text-black font-semibold`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((value) => (
                    <td key={value} className={cell}>
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

/**
 * One template for gift, guide and ordering pages. The answer comes first, in
 * plain text and without a reveal animation, because that sentence is what
 * both a hurried visitor and an answer engine are looking for.
 */
export function LandingPage({ path }: { path: string }) {
  const page = getLanding(path)!;
  const picks = page.picks.slugs.map((slug) => getProduct(slug)!);
  const parent = getLanding(path.slice(0, path.lastIndexOf("/")));
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    ...(parent ? [{ name: parent.crumb, path: parent.path }] : []),
    { name: page.crumb, path },
  ];

  return (
    <>
      {page.article && (
        <JsonLd
          data={articleSchema({
            title: page.title,
            description: page.description,
            path,
            image: picks[0].images[0],
            published: page.published,
            updated: page.updated,
          })}
        />
      )}

      <section className="ground-mist px-margin-mobile md:px-margin-desktop pt-28 md:pt-32 pb-16 md:pb-20 text-center">
        <Breadcrumbs crumbs={crumbs} />
        <p className="eyebrow font-headline mt-12">{page.eyebrow}</p>
        <h1 className="font-headline font-semibold text-display-xl text-black mt-4 max-w-[18ch] mx-auto">
          {page.heading}
        </h1>
        <p className="font-body text-lg text-gray-600 mt-6 max-w-[58ch] mx-auto">{page.lead}</p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mt-8">
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Order on WhatsApp
          </a>
          <Link href="/catalog" className="link-quiet font-headline">
            See all frames
          </Link>
        </div>
        {page.article && (
          <p className="font-body text-sm text-gray-600 mt-8">
            By The Aviator&apos;s Keep. Updated{" "}
            <time dateTime={page.updated}>
              {new Date(page.updated).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "UTC",
              })}
            </time>
          </p>
        )}
      </section>

      <section className="bg-white px-margin-mobile md:px-margin-desktop pt-16 md:pt-24">
        <h2 className={`${h2} text-center mb-12 md:mb-16`}>{page.picks.heading}</h2>
        <ProductGrid products={picks} />
      </section>

      <div className="bg-white px-margin-mobile md:px-margin-desktop py-20 md:py-28">
        <div className="max-w-[680px] mx-auto space-y-16 md:space-y-20">
          {page.facts && (
            <section>
              <h2 className={h2}>The details</h2>
              <table className="w-full mt-6 text-left font-body text-gray-600 border-t border-gray-200">
                <tbody>
                  {FACTS.map(([label, value]) => (
                    <tr key={label}>
                      <th scope="row" className={`${cell} w-[34%] font-headline text-black font-normal`}>
                        {label}
                      </th>
                      <td className={cell}>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {page.sections.map((s) => (
            <Section key={s.heading} section={s} />
          ))}

          <section>
            <h2 className={h2}>Questions</h2>
            <div className="mt-6 border-t border-gray-200">
              {page.faqs.map((f) => (
                <div key={f.q} className="py-5 border-b border-gray-200">
                  <h3 className="font-headline text-black">{f.q}</h3>
                  <p className="font-body text-gray-600 mt-2">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <nav aria-label="Related pages" className="flex flex-wrap gap-x-8 gap-y-3">
            {page.related.map((r) => (
              <Link key={r.href} href={r.href} className="link-quiet font-headline">
                {r.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
