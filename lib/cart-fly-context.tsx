"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface FlyingItem {
  id: number;
  src: string;
  from: Box;
  to: Box;
}

interface Burst {
  id: number;
  x: number;
  y: number;
}

interface CartFlyContextValue {
  cartIconRef: RefObject<HTMLElement | null>;
  flyToCart: (src: string, fromEl: HTMLElement) => void;
  pulseKey: number;
}

const CartFlyContext = createContext<CartFlyContextValue | null>(null);

const CONFETTI_COLORS = ["#f5c518", "#000000", "#d9ae00", "#ffffff"];
const CONFETTI_COUNT = 14;

export function CartFlyProvider({ children }: { children: ReactNode }) {
  const cartIconRef = useRef<HTMLElement | null>(null);
  const [flying, setFlying] = useState<FlyingItem | null>(null);
  const [burst, setBurst] = useState<Burst | null>(null);
  const [pulseKey, setPulseKey] = useState(0);
  const idRef = useRef(0);

  const flyToCart = useCallback((src: string, fromEl: HTMLElement) => {
    const cartEl = cartIconRef.current;
    if (!cartEl) return;
    const fromRect = fromEl.getBoundingClientRect();
    const toRect = cartEl.getBoundingClientRect();
    idRef.current += 1;

    setFlying({
      id: idRef.current,
      src,
      from: { x: fromRect.left, y: fromRect.top, width: fromRect.width, height: fromRect.height },
      to: {
        x: toRect.left + toRect.width / 2,
        y: toRect.top + toRect.height / 2,
        width: 20,
        height: 20,
      },
    });
  }, []);

  function handleFlightComplete() {
    setFlying(null);
    const cartEl = cartIconRef.current;
    if (cartEl) {
      const rect = cartEl.getBoundingClientRect();
      setBurst({ id: idRef.current, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    }
    setPulseKey((k) => k + 1);
  }

  return (
    <CartFlyContext.Provider value={{ cartIconRef, flyToCart, pulseKey }}>
      {children}

      <AnimatePresence>
        {flying && (
          <motion.img
            key={flying.id}
            src={flying.src}
            initial={{
              opacity: 1,
              x: flying.from.x,
              y: flying.from.y,
              width: flying.from.width,
              height: flying.from.height,
              rotate: 0,
            }}
            animate={{
              opacity: 0.5,
              x: flying.to.x - flying.to.width / 2,
              y: flying.to.y - flying.to.height / 2,
              width: flying.to.width,
              height: flying.to.height,
              rotate: 20,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.6, 1] }}
            onAnimationComplete={handleFlightComplete}
            className="fixed top-0 left-0 z-200 rounded-lg object-cover pointer-events-none shadow-xl"
            style={{ objectFit: "cover" }}
          />
        )}
      </AnimatePresence>

      {burst && <ConfettiBurst key={burst.id} x={burst.x} y={burst.y} onDone={() => setBurst(null)} />}
    </CartFlyContext.Provider>
  );
}

function ConfettiBurst({ x, y, onDone }: { x: number; y: number; onDone: () => void }) {
  const piecesRef = useRef(
    Array.from({ length: CONFETTI_COUNT }, (_, i) => ({
      id: i,
      angle: (Math.PI * 2 * i) / CONFETTI_COUNT + Math.random() * 0.5,
      distance: 36 + Math.random() * 36,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      rotate: Math.random() * 360,
    }))
  );

  return (
    <div className="fixed top-0 left-0 z-200 pointer-events-none" style={{ transform: `translate(${x}px, ${y}px)` }}>
      {piecesRef.current.map((p, i) => (
        <motion.span
          key={p.id}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{
            x: Math.cos(p.angle) * p.distance,
            y: Math.sin(p.angle) * p.distance,
            opacity: 0,
            rotate: p.rotate,
          }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          onAnimationComplete={i === piecesRef.current.length - 1 ? onDone : undefined}
          className="absolute w-1.5 h-1.5"
          style={{ background: p.color }}
        />
      ))}
    </div>
  );
}

export function useCartFly() {
  const ctx = useContext(CartFlyContext);
  if (!ctx) throw new Error("useCartFly must be used within CartFlyProvider");
  return ctx;
}
