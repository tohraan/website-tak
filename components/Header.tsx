"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { WA_MESSAGES, waLink } from "@/data/site";

const NAV_LINKS = [
  { label: "Shop", href: "/catalog" },
  { label: "About", href: "/our-story" },
  { label: "Corporate", href: "/corporate" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(href));
}

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-white border-b border-gray-200">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center px-margin-mobile md:px-margin-desktop py-4 max-w-[1280px] mx-auto">
        <Link href="/" className="flex items-center shrink-0 justify-self-start" aria-label="The Aviator's Keep — home">
          <Image
            src="/logo/tak-mark-black.png"
            alt="TAK"
            width={927}
            height={383}
            priority
            className="h-8 w-auto"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8 justify-self-center">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`font-headline text-sm transition-colors ${
                isActive(pathname, link.href)
                  ? "text-black font-semibold"
                  : "text-gray-600 hover:text-black"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4 md:gap-5 justify-self-end">
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="material-symbols-outlined text-black hover:text-gray-600 transition-colors hidden sm:inline-block"
          >
            chat
          </a>
          <Link
            href="/cart"
            aria-label="View cart"
            className="relative material-symbols-outlined text-black hover:text-gray-600 transition-colors"
          >
            shopping_bag
            {count > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-on-primary font-data-mono">
                {count}
              </span>
            )}
          </Link>
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-on-primary font-headline text-sm font-semibold px-5 py-2 hover:bg-primary-deep transition-colors hidden sm:inline-block"
          >
            Order Now
          </a>
          <button
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="material-symbols-outlined text-black md:hidden"
          >
            {mobileOpen ? "close" : "menu"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="md:hidden border-t border-gray-200 bg-white px-margin-mobile py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`font-headline text-base ${
                isActive(pathname, link.href) ? "text-black font-semibold" : "text-gray-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-on-primary font-headline text-sm font-semibold px-5 py-3 text-center mt-2"
          >
            Order Now
          </a>
        </nav>
      )}
    </header>
  );
}
