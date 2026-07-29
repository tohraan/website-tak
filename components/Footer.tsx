import Link from "next/link";
import { SITE, WA_MESSAGES, waLink } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-inverse-surface border-t-4 border-primary-container">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-16 max-w-[1280px] mx-auto">
        <div className="col-span-1 md:col-span-1">
          <div className="font-headline text-2xl text-primary-fixed mb-4 font-bold">
            TAK
          </div>
          <p className="text-secondary-fixed-dim font-body max-w-xs">
            Crafting frames worthy of the aircraft they carry.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h5 className="font-headline text-sm text-white uppercase mb-2 tracking-widest font-bold">
            Navigation
          </h5>
          <Link
            href="/catalog"
            className="text-secondary-fixed-dim hover:text-white transition-colors hover:translate-x-1 duration-200 inline-block w-fit"
          >
            Shop the Collection
          </Link>
          <Link
            href="/our-story"
            className="text-secondary-fixed-dim hover:text-white transition-colors hover:translate-x-1 duration-200 inline-block w-fit"
          >
            Our Story
          </Link>
          <Link
            href="/our-story#process"
            className="text-secondary-fixed-dim hover:text-white transition-colors hover:translate-x-1 duration-200 inline-block w-fit"
          >
            How It's Made
          </Link>
          <Link
            href="/cart"
            className="text-secondary-fixed-dim hover:text-white transition-colors hover:translate-x-1 duration-200 inline-block w-fit"
          >
            Your Flight Bag
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <h5 className="font-headline text-sm text-white uppercase mb-2 tracking-widest font-bold">
            Connect
          </h5>
          <a
            href={waLink(WA_MESSAGES.footer)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary-fixed-dim hover:text-white transition-colors hover:translate-x-1 duration-200 inline-block w-fit"
          >
            WhatsApp
          </a>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary-fixed-dim hover:text-white transition-colors hover:translate-x-1 duration-200 inline-block w-fit"
          >
            Instagram — @{SITE.instagramHandle}
          </a>
          <Link
            href="/cart#corporate"
            className="text-secondary-fixed-dim hover:text-white transition-colors hover:translate-x-1 duration-200 inline-block w-fit"
          >
            Corporate &amp; Bulk Orders
          </Link>
        </div>

        <div className="space-y-4">
          <h5 className="font-headline text-sm text-white uppercase tracking-widest font-bold">
            Based In
          </h5>
          <p className="text-secondary-fixed-dim font-body">{SITE.location}</p>
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block yellow-gradient text-on-primary-fixed font-headline text-sm uppercase tracking-widest px-6 py-3 font-bold hover:brightness-110 transition-all"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
      <div className="px-margin-mobile md:px-margin-desktop py-8 border-t border-white/10 max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="text-surface-variant/70 font-data-mono text-xs uppercase tracking-widest text-center">
          © {year} The Aviator's Keep. Hand-assembled in Dubai.
        </span>
      </div>
    </footer>
  );
}
