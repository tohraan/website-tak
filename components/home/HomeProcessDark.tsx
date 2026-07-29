import Image from "next/image";
import { PRODUCTS, PHYSICAL_SPEC } from "@/data/products";
import { Reveal } from "@/components/Reveal";

const featured = PRODUCTS.find((p) => p.slug === "emirates-a380")!;

// Source screen: "Live Global Flight Monitoring" with fabricated transponder
// counts and a fake radar map. Repurposed with the same dark, glass-panel,
// dot-grid visual language into real information: how a TAK order actually
// moves, and the real physical spec of the piece being built.
export function HomeProcessDark() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="h-full w-full bg-[radial-gradient(#f5c518_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5">
            <span className="text-primary font-headline tracking-[0.3em] uppercase block mb-4 text-sm">
              How It Works
            </span>
            <h2 className="font-headline text-white text-[40px] md:text-[52px] leading-none uppercase mb-8">
              From Message <br />
              <span className="text-primary">To Your Wall</span>
            </h2>
            <div className="space-y-6">
              <div className="dark-glass p-6 aviation-border">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-white font-headline text-sm uppercase">
                    Aircraft Available
                  </span>
                  <span className="text-primary font-data-mono">
                    {PRODUCTS.length}
                  </span>
                </div>
                <div className="text-xs text-surface-variant/60 uppercase">
                  Across {PRODUCTS.length} airlines, hand-built to order in Dubai
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="dark-glass p-4 border border-outline/20">
                  <span className="text-[10px] text-surface-variant block uppercase mb-1">
                    Model Scale
                  </span>
                  <span className="text-white font-headline text-2xl">
                    20 <span className="text-xs">CM</span>
                  </span>
                </div>
                <div className="dark-glass p-4 border border-outline/20">
                  <span className="text-[10px] text-surface-variant block uppercase mb-1">
                    Assembly
                  </span>
                  <span className="text-white font-headline text-2xl">100%</span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7 relative group" delay={0.1}>
            <div className="absolute -inset-1 bg-primary/20 blur opacity-30 group-hover:opacity-50 transition-all" />
            <div className="relative bg-[#0a0a0a] border border-white/10 rounded-lg overflow-hidden">
              <div className="relative w-full h-[500px]">
                <Image
                  src={featured.images[2]}
                  alt={featured.name}
                  fill
                  className="object-cover opacity-70"
                />
              </div>
              <div className="absolute top-8 left-8 flex flex-col gap-4">
                <div className="bg-black/80 backdrop-blur border border-primary/40 px-4 py-2 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-white font-data-mono text-xs">
                    NOW BUILDING: {featured.name.toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="absolute bottom-8 right-8 space-y-2 max-w-xs">
                <div className="bg-black/60 backdrop-blur p-4 border-l-2 border-primary">
                  <div className="text-primary font-headline text-[10px] mb-2 uppercase tracking-widest">
                    Physical Spec
                  </div>
                  <div className="space-y-1 text-white font-data-mono text-xs">
                    {PHYSICAL_SPEC.slice(0, 3).map((spec) => (
                      <div key={spec.label} className="flex justify-between gap-4">
                        <span className="text-surface-variant">{spec.label}</span>
                        <span className="text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
