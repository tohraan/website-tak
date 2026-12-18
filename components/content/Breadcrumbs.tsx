import Link from "next/link";
import { JsonLd, breadcrumbSchema, type Crumb } from "@/lib/schema";

/** The visible trail and its structured data, from one list so they agree. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <nav aria-label="Breadcrumb" className="font-body text-sm text-gray-600">
        <ol className="flex flex-wrap justify-center gap-x-2">
          {crumbs.map((c, i) => (
            <li key={c.path} className="flex gap-x-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i === crumbs.length - 1 ? (
                <span aria-current="page">{c.name}</span>
              ) : (
                <Link href={c.path} className="hover:text-black transition-colors">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
