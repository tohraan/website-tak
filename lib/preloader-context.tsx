"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface PreloaderContextValue {
  ready: boolean;
  markReady: () => void;
}

const PreloaderContext = createContext<PreloaderContextValue | null>(null);

export function PreloaderProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  return (
    <PreloaderContext.Provider value={{ ready, markReady: () => setReady(true) }}>
      {children}
    </PreloaderContext.Provider>
  );
}

function usePreloaderContext() {
  const ctx = useContext(PreloaderContext);
  if (!ctx) throw new Error("Preloader hooks must be used within PreloaderProvider");
  return ctx;
}

/** Gates a page's own entrance animation until the branded preloader has cleared. */
export function usePreloaderReady() {
  return usePreloaderContext().ready;
}

export function usePreloaderMarkReady() {
  return usePreloaderContext().markReady;
}
