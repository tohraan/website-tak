"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { SITE, WA_MESSAGES, waLink } from "@/data/site";

const NAV_LINKS = [
  { label: "Shop", href: "/catalog" },
  { label: "Collections", href: "/catalog" },
  { label: "How It Works", href: "/our-story#process" },
  { label: "About", href: "/our-story" },
  { label: "Corporate", href: "/cart#corporate" },
];

function isActive(pathname: string, href: string) {
  const base = href.split("#")[0];
  return base !== "/" && pathname.startsWith(base);
}

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 max-w-[1280px] mx-auto">
        <Link
          href="/"
          className="font-headline text-2xl font-bold tracking-tighter text-on-surface"
        >
          TAK
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`font-headline text-sm uppercase tracking-widest transition-colors duration-300 pb-1 ${
                isActive(pathname, link.href)
                  ? "text-primary border-b-2 border-primary"
                  : "text-on-surface hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="material-symbols-outlined text-on-surface hover:text-primary transition-colors hidden sm:inline-block"
          >
            chat
          </a>
          <Link
            href="/cart"
            aria-label="View cart"
            className="relative material-symbols-outlined text-on-surface hover:text-primary transition-colors"
          >
            shopping_bag
            {count > 0 && (
              <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary-container px-1 text-[10px] font-bold text-on-primary-container font-data-mono">
                {count}
              </span>
            )}
          </Link>
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="yellow-gradient text-on-primary-fixed font-headline text-xs md:text-sm uppercase tracking-widest px-4 md:px-6 py-2 transition-transform active:scale-95 font-bold hover:brightness-110"
          >
            Order Now
          </a>
          <button
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="material-symbols-outlined text-on-surface md:hidden"
          >
            {mobileOpen ? "close" : "menu"}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="md:hidden border-t border-outline-variant/30 bg-surface px-margin-mobile py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`font-headline text-base uppercase tracking-widest ${
                isActive(pathname, link.href) ? "text-primary" : "text-on-surface"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
