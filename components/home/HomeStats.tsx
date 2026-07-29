import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";

const STATS = [
  { value: "20cm", label: "Model Scale, Every Piece" },
  { value: "2", label: "Variants — Standard or Customized" },
  { value: "+50 AED", label: "To Fully Customize The Plaque" },
  { value: "100%", label: "Hand-Assembled, Not Mass-Produced" },
];

export function HomeStats() {
  return (
    <section className="py-20 bg-background border-b border-outline-variant/30">
      <RevealGroup className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((stat, i) => (
          <RevealItem
            key={stat.label}
            className={`text-center ${
              i < STATS.length - 1 ? "md:border-r border-outline-variant" : ""
            }`}
          >
            <div className="font-headline text-4xl md:text-5xl text-on-surface mb-2">
              {stat.value}
            </div>
            <div className="font-headline text-xs uppercase text-secondary tracking-widest">
              {stat.label}
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
