import type { Metadata } from "next";
import { CartClient } from "@/components/cart/CartClient";

export const metadata: Metadata = {
  title: "Your Flight Bag",
  description: "Review your order and check out over WhatsApp.",
  // Per-visitor state — nothing stable to index. Matches the robots.ts rule.
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return <CartClient />;
}
