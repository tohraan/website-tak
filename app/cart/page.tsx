import type { Metadata } from "next";
import { CartClient } from "@/components/cart/CartClient";

export const metadata: Metadata = {
  title: "Your Flight Bag | The Aviator's Keep",
  description: "Review your order and check out via WhatsApp.",
};

export default function CartPage() {
  return <CartClient />;
}
