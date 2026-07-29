"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct, VARIANTS, type VariantId } from "@/data/products";

export interface CartLine {
  slug: string;
  variantId: VariantId;
  quantity: number;
}

interface CartContextValue {
  lines: CartLine[];
  addItem: (slug: string, variantId: VariantId, quantity?: number) => void;
  removeItem: (slug: string, variantId: VariantId) => void;
  setQuantity: (slug: string, variantId: VariantId, quantity: number) => void;
  clear: () => void;
  count: number;
  subtotalAED: number;
  isReady: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "tak-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      // corrupt/blocked storage — start empty rather than throwing
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, isReady]);

  const addItem: CartContextValue["addItem"] = (slug, variantId, quantity = 1) => {
    setLines((prev) => {
      const existing = prev.find(
        (l) => l.slug === slug && l.variantId === variantId
      );
      if (existing) {
        return prev.map((l) =>
          l.slug === slug && l.variantId === variantId
            ? { ...l, quantity: l.quantity + quantity }
            : l
        );
      }
      return [...prev, { slug, variantId, quantity }];
    });
  };

  const removeItem: CartContextValue["removeItem"] = (slug, variantId) => {
    setLines((prev) =>
      prev.filter((l) => !(l.slug === slug && l.variantId === variantId))
    );
  };

  const setQuantity: CartContextValue["setQuantity"] = (
    slug,
    variantId,
    quantity
  ) => {
    if (quantity <= 0) {
      removeItem(slug, variantId);
      return;
    }
    setLines((prev) =>
      prev.map((l) =>
        l.slug === slug && l.variantId === variantId ? { ...l, quantity } : l
      )
    );
  };

  const clear = () => setLines([]);

  const { count, subtotalAED } = useMemo(() => {
    let count = 0;
    let subtotalAED = 0;
    for (const line of lines) {
      const product = getProduct(line.slug);
      const variant = VARIANTS.find((v) => v.id === line.variantId);
      if (!product || !variant) continue;
      count += line.quantity;
      subtotalAED += variant.priceAED * line.quantity;
    }
    return { count, subtotalAED };
  }, [lines]);

  return (
    <CartContext.Provider
      value={{
        lines,
        addItem,
        removeItem,
        setQuantity,
        clear,
        count,
        subtotalAED,
        isReady,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
