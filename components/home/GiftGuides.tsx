import Link from "next/link";
import { COLLECTIONS } from "@/data/collections";
import { Reveal } from "@/components/Reveal";

const OCCASIONS = [
  { label: "Pilot and aviation gifts", text: "Choose by person, aircraft and occasion.", href: "/pilot-gifts" },
  { label: "Retirement", text: "The aircraft, the name and the years.", href: "/pilot-gifts/retirement" },
  { label: "Graduation and captain upgrade", text: "First solo, new wings, new stripes.", href: "/pilot-gifts/graduation" },
  { label: "Cabin crew", text: "For joining, leaving and milestone years.", href: "/guides/gifts-for-cabin-crew" },
];

/** Ways in for visitors who arrive with a person in mind, not a livery. */
export function GiftGuides() {
  return (
    <section className="bg-gray-100 px-margin-mobile md:px-margin-desktop section-rhythm">
      <Reveal className="max-w-[1080px] mx-auto">
        <div className="text-center">
          <p className="eyebrow font-headline">Giving one</p>
          <h2 className="font-headline font-semibold text-display-xl text-black mt-4 max-w-[18ch] mx-auto">
            Start with who it is for.
          </h2>
        </div>
        <ul className="grid md:grid-cols-2 gap-x-16 mt-14 md:mt-20">
          {OCCASIONS.map((o) => (
            <li key={o.href} className="border-t border-gray-300 py-6">
              <h3>
                <Link href={o.href} className="link-quiet font-headline">
                  {o.label}
                </Link>
              </h3>
              <p className="font-body text-gray-600 mt-1">{o.text}</p>
            </li>
          ))}
        </ul>
        <nav aria-label="Shop by livery" className="flex flex-wrap justify-center gap-2 mt-12">
          {COLLECTIONS.map((c) => (
            <Link key={c.slug} href={`/collections/${c.slug}`} className="chip">
              {c.airline}
            </Link>
          ))}
        </nav>
      </Reveal>
    </section>
  );
}
