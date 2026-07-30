"use client";

import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { usePathname, useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { useCart } from "@/lib/cart-context";
import { WA_MESSAGES, waLink } from "@/data/site";
import { Icon } from "@/components/Icon";

const OptionWheel = dynamic(() => import("@/components/OptionWheel"), { ssr: false });

const NAV_LINKS = [
  { label: "Shop", href: "/catalog" },
  { label: "About", href: "/our-story" },
  { label: "Corporate", href: "/corporate" },
];

const SIDEBAR_ITEMS = [
  { label: "Shop", href: "/catalog", external: false },
  { label: "About", href: "/our-story", external: false },
  { label: "Corporate", href: "/corporate", external: false },
  { label: "Cart", href: "/cart", external: false },
  { label: "WhatsApp", href: waLink(WA_MESSAGES.generic), external: true },
];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(href));
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const defaultSidebarIndex = useMemo(() => {
    const idx = SIDEBAR_ITEMS.findIndex((item) => !item.external && isActive(pathname, item.href));
    return idx === -1 ? 0 : idx;
  }, [pathname]);

  function goToSidebarItem(index: number) {
    const item = SIDEBAR_ITEMS[index];
    if (!item) return;
    setMobileOpen(false);
    if (item.external) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    } else {
      router.push(item.href);
    }
  }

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
            className="text-black hover:text-gray-600 transition-colors hidden sm:inline-block"
          >
            <Icon name="chat" />
          </a>
          <Link
            href="/cart"
            aria-label="View cart"
            className="relative text-black hover:text-gray-600 transition-colors"
          >
            <Icon name="shopping_bag" />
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
            className="text-black md:!hidden"
          >
            <Icon name={mobileOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      <div
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-sm bg-black transition-transform duration-300 ease-out md:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-margin-mobile py-4 border-b border-white/10">
          <span className="font-headline text-eyebrow uppercase tracking-widest text-white/50">
            Menu
          </span>
          <button
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="text-white"
          >
            <Icon name="close" />
          </button>
        </div>

        <div className="h-[calc(100%-64px)]">
          {mobileOpen && (
            <OptionWheel
              items={SIDEBAR_ITEMS.map((item) => item.label)}
              defaultSelected={defaultSidebarIndex}
              onChange={goToSidebarItem}
              side="right"
              textColor="rgba(255,255,255,0.35)"
              activeColor="#f5c518"
              fontSize={2}
              inset={32}
              spacing={1.6}
              tilt={10}
            />
          )}
        </div>
      </div>
    </header>
  );
}
