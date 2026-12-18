"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { useDarkHeader } from "@/lib/useDarkHeader";
import { useCartFly } from "@/lib/cart-fly-context";
import { WA_MESSAGES, waLink } from "@/data/site";
import { Icon } from "@/components/Icon";

/**
 * Apple's global nav, to the measurement.
 *
 * The geometry is not stylistic preference — it is what makes the bar read as
 * Apple's rather than as a generic site header:
 *
 * - 44px tall. Exactly the height of a primary pill button, which is why a
 *   CTA lower on the page looks like it belongs to the same system.
 * - Every item is 12px with -0.01em tracking and 14px of side padding. There
 *   is no 14px or 17px text in this bar, and no bold.
 * - The plate is `rgba(255,255,255,0.8)` under `saturate(1.8) blur(20px)`.
 *   The saturation boost is the part people drop; blur alone gives a flat
 *   grey haze instead of letting colour glow through from underneath.
 * - No border, no shadow, no floating circular buttons. Separation comes
 *   entirely from the frosting.
 * - The plate is always on. Apple does not fade its nav in on scroll; a
 *   clear-at-the-top nav is a different design language.
 *
 * TAK's WhatsApp CTAs used to sit in this bar as filled pills. Apple has no
 * buttons in its global nav, so the order link rides here as a nav item like
 * any other, and the pill CTAs live in the page body where Apple puts them.
 */

const NAV_LINKS = [
  { label: "Shop", href: "/catalog" },
  { label: "Pilot Gifts", href: "/pilot-gifts" },
  { label: "Our Story", href: "/our-story" },
  { label: "Corporate", href: "/corporate" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(href));
}

export function Header() {
  const pathname = usePathname();
  const { count } = useCart();
  const { cartIconRef, pulseKey } = useCartFly();
  const { onDark } = useDarkHeader();
  const [mobileOpen, setMobileOpen] = useState(false);

  // The sheet is a fixed overlay; leaving the page scrollable behind it lets
  // the content drift under the open menu on iOS.
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileOpen]);

  // While the sheet is open Apple darkens the whole bar to match the sheet,
  // regardless of what section is underneath.
  const dark = onDark || mobileOpen;

  const linkBase =
    "px-[14px] text-xs leading-none transition-colors duration-[0.32s] ease-apple";
  const linkColor = dark
    ? "text-white/80 hover:text-white"
    : "text-ink-80 hover:text-black";

  return (
    <header
      className="fixed top-0 inset-x-0 z-[9999]"
      style={{ height: "var(--nav-height)" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-colors duration-[0.32s] ease-apple"
        style={{
          backgroundColor: dark ? "var(--glass-bg-dark-heavy)" : "var(--glass-bg)",
          backdropFilter: "var(--glass-blur)",
          WebkitBackdropFilter: "var(--glass-blur)",
        }}
      />

      <nav
        aria-label="Primary"
        className="relative mx-auto flex h-full max-w-body items-center justify-between px-margin-mobile md:px-5"
      >
        {/* Hamburger — phone only, on the left as Apple places it. */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
          className={`md:hidden -ml-2 flex h-11 w-11 items-center justify-center transition-colors duration-[0.32s] ease-apple ${
            dark ? "text-white" : "text-black"
          }`}
        >
          <Icon name={mobileOpen ? "close" : "menu"} />
        </button>

        <Link
          href="/"
          aria-label="The Aviator's Keep — home"
          onClick={() => setMobileOpen(false)}
          className="flex items-center px-[14px] md:pl-0"
        >
          <Image
            src={dark ? "/logo/tak-mark-white.png" : "/logo/tak-mark-black.png"}
            alt="TAK"
            width={927}
            height={383}
            priority
            className="h-[15px] w-auto transition-opacity duration-[0.32s] ease-apple"
          />
        </Link>

        <ul className="hidden md:flex flex-1 items-center justify-center">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
                className={`${linkBase} ${
                  isActive(pathname, link.href)
                    ? dark
                      ? "text-white"
                      : "text-black"
                    : linkColor
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={waLink(WA_MESSAGES.generic)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkBase} ${linkColor}`}
            >
              Order on WhatsApp
            </a>
          </li>
        </ul>

        <Link
          href="/cart"
          ref={cartIconRef as React.RefObject<HTMLAnchorElement | null>}
          aria-label={count > 0 ? `View cart, ${count} items` : "View cart"}
          onClick={() => setMobileOpen(false)}
          className={`relative flex h-11 w-11 items-center justify-center -mr-2 md:mr-0 transition-colors duration-[0.32s] ease-apple ${
            dark ? "text-white" : "text-black"
          }`}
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
            <span className="absolute right-1 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-on-primary">
              {count}
            </span>
          )}
        </Link>
      </nav>

      {/* Mobile sheet. Apple drops a single frosted panel from under the bar
          and sets the links at 17px with hairline rules — not a drawer, not
          an overlay with its own scrim. */}
      <div
        className={`md:hidden fixed inset-x-0 overflow-hidden transition-[max-height,opacity] duration-[0.32s] ease-apple ${
          mobileOpen ? "max-h-[calc(100svh-var(--nav-height))] opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{
          top: "var(--nav-height)",
          height: mobileOpen ? "calc(100svh - var(--nav-height))" : 0,
          backgroundColor: "var(--glass-bg-dark-heavy)",
          backdropFilter: "var(--glass-blur)",
          WebkitBackdropFilter: "var(--glass-blur)",
        }}
        aria-hidden={!mobileOpen}
      >
        <ul className="px-margin-mobile pt-2">
          {[
            { label: "Shop the Collection", href: "/catalog", external: false },
            { label: "Our Story", href: "/our-story", external: false },
            { label: "Corporate & Bulk Orders", href: "/corporate", external: false },
            { label: "Cart", href: "/cart", external: false },
            {
              label: "Order on WhatsApp",
              href: waLink(WA_MESSAGES.generic),
              external: true,
            },
          ].map((item, i) => (
            <li
              key={item.href}
              className="border-b border-white/10 last:border-0"
              style={{
                transitionDelay: mobileOpen ? `${0.04 * i + 0.08}s` : "0s",
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? "none" : "translateY(-6px)",
                transitionProperty: "opacity, transform",
                transitionDuration: "var(--duration-slower)",
                transitionTimingFunction: "var(--ease-apple)",
              }}
            >
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-base text-white"
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-base text-white"
                  tabIndex={mobileOpen ? 0 : -1}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
