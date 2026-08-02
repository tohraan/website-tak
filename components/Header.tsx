"use client";

import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useState, useMemo } from "react";
import { useCart } from "@/lib/cart-context";
import { useCartFly } from "@/lib/cart-fly-context";
import { WA_MESSAGES, waLink } from "@/data/site";
import { Icon, WhatsAppIcon } from "@/components/Icon";

const OptionWheel = dynamic(() => import("@/components/OptionWheel"), { ssr: false });
const PillNav = dynamic(() => import("@/components/PillNav"), { ssr: false });

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/catalog" },
  { label: "About", href: "/our-story" },
  { label: "Corporate", href: "/corporate" },
];

const SIDEBAR_ITEMS = [
  { label: "Home", href: "/", external: false },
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
  const { cartIconRef, pulseKey } = useCartFly();
  const [mobileOpen, setMobileOpen] = useState(false);

  const defaultSidebarIndex = useMemo(() => {
    const idx = SIDEBAR_ITEMS.findIndex((item) => !item.external && isActive(pathname, item.href));
    return idx === -1 ? 0 : idx;
  }, [pathname]);

  const activeNavHref = useMemo(
    () => NAV_LINKS.find((link) => isActive(pathname, link.href))?.href,
    [pathname]
  );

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
    <header className="fixed top-0 w-full z-50">
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 px-margin-mobile md:px-margin-desktop py-4 max-w-[1280px] mx-auto">
        <Link
          href="/"
          className="flex items-center justify-center shrink-0 justify-self-start w-11 h-11 rounded-full bg-black p-2 shadow-lg"
          aria-label="The Aviator's Keep — home"
        >
          <Image
            src="/logo/tak-mark-white.png"
            alt="TAK"
            width={927}
            height={383}
            priority
            className="w-full h-full object-contain"
          />
        </Link>

        <div className="hidden md:flex justify-self-center site-pill-nav">
          <PillNav
            items={NAV_LINKS}
            activeHref={activeNavHref}
            baseColor="#000000"
            pillColor="#ffffff"
            pillTextColor="#000000"
            hoveredPillTextColor="#ffffff"
            className="shadow-lg"
          />
        </div>

        <div className="flex items-center gap-3 justify-self-end">
          <Link
            href="/cart"
            ref={cartIconRef as React.RefObject<HTMLAnchorElement | null>}
            aria-label="View cart"
            className="relative flex items-center justify-center w-11 h-11 rounded-full bg-black text-white shadow-lg hover:bg-gray-900 transition-colors"
          >
            <motion.span
              key={pulseKey}
              initial={{ scale: 1 }}
              animate={pulseKey > 0 ? { scale: [1, 1.35, 0.9, 1] } : { scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex items-center justify-center"
            >
              <Icon name="shopping_bag" />
            </motion.span>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-on-primary font-data-mono">
                {count}
              </span>
            )}
          </Link>
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 rounded-full bg-white text-black px-4 py-2.5 shadow-lg font-headline text-sm font-semibold hover:bg-black hover:text-white transition-colors"
          >
            <WhatsAppIcon size={16} />
            Chat Now
          </a>
          <a
            href={waLink(WA_MESSAGES.generic)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-primary text-on-primary font-headline text-sm font-semibold px-5 py-2.5 shadow-lg hover:bg-primary-deep transition-colors hidden sm:inline-block"
          >
            Order Now
          </a>
          <button
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="flex items-center justify-center w-11 h-11 rounded-full bg-black text-white shadow-lg md:!hidden"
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
