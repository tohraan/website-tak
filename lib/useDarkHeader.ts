"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Header state that depends on what is currently underneath it.
 *
 * `onDark` — a dark-ground section is passing under the header band. The
 * header floats with no plate of its own, which works on light scenes but
 * hides the black logo mark and cart button against the ink scenes, so its
 * round controls invert while a dark section is behind them. Sections opt in
 * with `data-scheme="dark"`.
 *
 * `scrolled` — the page has moved at all. Once it has, the header earns a
 * translucent plate so full-bleed imagery and headlines stop colliding with
 * the nav as they scroll past. At the very top it stays perfectly clear so
 * the hero reads as one uninterrupted composition.
 */
export function useDarkHeader() {
  const pathname = usePathname();
  const [state, setState] = useState({ onDark: false, scrolled: false });

  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>('[data-scheme="dark"]')
    );

    // Sampled at the vertical centre of the header row.
    const BAND = 38;
    const check = () => {
      const onDark = els.some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= BAND && r.bottom >= BAND;
      });
      const scrolled = window.scrollY > 24;
      setState((prev) =>
        prev.onDark === onDark && prev.scrolled === scrolled
          ? prev
          : { onDark, scrolled }
      );
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  return state;
}
