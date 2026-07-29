import Link from "next/link";
import Image from "next/image";
import { SITE, WA_MESSAGES, waLink } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black border-t-2 border-primary">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-14 max-w-[1280px] mx-auto">
        <div>
          <Image
            src="/logo/tak-mark-white.png"
            alt="TAK"
            width={927}
            height={383}
            className="h-6 w-auto mb-4"
          />
          <p className="text-gray-400 font-body max-w-xs text-sm">
            Crafting frames worthy of the aircraft they carry.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h5 className="font-headline text-sm text-white mb-1 font-semibold">Navigation</h5>
          <Link href="/catalog" className="text-gray-400 hover:text-white transition-colors text-sm">
            Shop the Collection
          </Link>
          <Link href="/our-story" className="text-gray-400 hover:text-white transition-colors text-sm">
            Our Story
          </Link>
          <Link href="/cart" className="text-gray-400 hover:text-white transition-colors text-sm">
            Cart
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <h5 className="font-headline text-sm text-white mb-1 font-semibold">Connect</h5>
          <a
            href={waLink(WA_MESSAGES.footer)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            WhatsApp
          </a>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            Instagram — @{SITE.instagramHandle}
          </a>
          <Link href="/corporate" className="text-gray-400 hover:text-white transition-colors text-sm">
            Corporate &amp; Bulk Orders
          </Link>
        </div>

        <div className="space-y-4">
          <h5 className="font-headline text-sm text-white font-semibold">Based In</h5>
          <p className="text-gray-400 font-body text-sm">{SITE.location}</p>
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-on-primary font-headline text-sm font-semibold px-6 py-3 hover:bg-primary-deep transition-colors"
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
      <div className="px-margin-mobile md:px-margin-desktop py-6 border-t border-gray-800 max-w-[1280px] mx-auto">
        <span className="text-gray-500 font-data-mono text-xs">
          © {year} The Aviator's Keep. Hand-assembled in Dubai.
        </span>
      </div>
    </footer>
  );
}
