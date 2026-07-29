"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

// Source screen: "Find Your Flight" (flight-number lookup — a feature TAK
// doesn't have). Repurposed with the identical visual bar into something
// TAK actually does: search the real 6-aircraft catalog by airline/aircraft.
export function HomeSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    router.push(query.trim() ? `/catalog?q=${encodeURIComponent(query.trim())}` : "/catalog");
  }

  return (
    <section className="py-12 bg-on-surface border-y border-primary/20">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row items-center gap-8"
        >
          <div className="shrink-0">
            <h3 className="font-headline text-2xl text-white uppercase tracking-wider flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">search</span>
              Find Your Aircraft
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 w-full">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-surface/10 border-outline border text-white font-headline px-6 py-3 focus:ring-1 focus:ring-primary outline-none uppercase placeholder:text-surface-variant/50"
              placeholder="AIRLINE OR AIRCRAFT (E.G. EMIRATES, A380)"
              type="text"
            />
            <button
              type="submit"
              className="yellow-gradient font-headline uppercase tracking-widest text-on-primary-fixed px-8 py-3 hover:brightness-110 transition-all"
            >
              Search the Hangar
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
