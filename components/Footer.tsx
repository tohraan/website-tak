import Link from "next/link";
import Image from "next/image";
import { SITE, WA_MESSAGES, waLink } from "@/data/site";

/**
 * Apple's footer, to the measurement.
 *
 * Three things about it are counter-intuitive enough that they get undone by
 * anyone tidying this file later:
 *
 * 1. It is LIGHT (#f5f5f7) on every page, including pages whose last section
 *    is full-bleed black. Apple never carries a dark section through to the
 *    footer — the light plate is what ends the page. So this element
 *    deliberately does NOT carry `data-scheme="dark"`.
 * 2. It is capped at 980px, narrower than the 1024px content above it. The
 *    footer stepping in from the body is a real part of the look.
 * 3. Everything in it is 12px. The column headings are 12px semibold; the
 *    links are 12px regular. There is no 14px anywhere.
 */

const NAVIGATION = [
  { label: "Shop the Collection", href: "/catalog" },
  { label: "Our Story", href: "/our-story" },
  { label: "Corporate & Bulk Orders", href: "/corporate" },
  { label: "Delivery & Ordering", href: "/delivery-and-ordering" },
  { label: "Cart", href: "/cart" },
];

const GIFTS = [
  { label: "Pilot & Aviation Gifts", href: "/pilot-gifts" },
  { label: "Pilot Retirement Gifts", href: "/pilot-gifts/retirement" },
  { label: "Graduation & Captain Upgrade", href: "/pilot-gifts/graduation" },
  { label: "How to Choose a Pilot Gift", href: "/guides/how-to-choose-a-pilot-gift" },
  { label: "Gifts for Cabin Crew", href: "/guides/gifts-for-cabin-crew" },
];

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-xs font-semibold text-gray-900 mb-2">{children}</h2>
  );
}

const linkClass =
  "text-xs text-gray-600 hover:text-gray-900 hover:underline transition-colors";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-100">
      <div className="max-w-content mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Footnote block — Apple opens the footer with its small print, not
            with the directory. */}
        <div className="pt-[37px] pb-[17px]">
          <p className="text-xs text-gray-600 max-w-reading">
            Every frame is hand-assembled to order in {SITE.location}. Livery
            colours are matched by eye to the aircraft they depict; slight
            variation between frames is a property of the process, not a
            defect.
          </p>
        </div>

        <div className="border-t border-gray-300" />

        {/* Directory */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-x-gutter gap-y-8 pt-6 pb-8">
          <div>
            <Image
              src="/logo/tak-mark-black.png"
              alt="TAK"
              width={927}
              height={383}
              className="h-5 w-auto mb-3"
            />
            <p className="text-xs text-gray-600 max-w-[22ch]">
              Crafting frames worthy of the aircraft they carry.
            </p>
          </div>

          <div>
            <ColumnHeading>Navigation</ColumnHeading>
            <ul className="flex flex-col gap-2">
              {NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>Gifts &amp; Guides</ColumnHeading>
            <ul className="flex flex-col gap-2">
              {GIFTS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ColumnHeading>Connect</ColumnHeading>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href={waLink(WA_MESSAGES.footer)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Instagram — @{SITE.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <ColumnHeading>Based In</ColumnHeading>
            <p className="text-xs text-gray-600 mb-3">{SITE.location}</p>
            <a
              href={waLink(WA_MESSAGES.generic)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-900 hover:underline"
            >
              Order on WhatsApp ›
            </a>
          </div>
        </div>

        <div className="border-t border-gray-300" />

        {/* Legal row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 pt-[17px] pb-[11px]">
          <span className="text-xs text-gray-600">
            Copyright © {year}{" "}
            The Aviator&apos;s Keep. All rights reserved.
          </span>
          <span className="text-xs text-gray-600">
            Hand-assembled in {SITE.location}
          </span>
        </div>
      </div>
    </footer>
  );
}
