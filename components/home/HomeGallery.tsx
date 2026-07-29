import Image from "next/image";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/Reveal";

const items = [
  {
    slug: "saudia-787",
    image: "/images/saudia/saudia-787-3.jpeg",
    caption: "Saudia 787 · Wall-Mounted",
    span: "md:col-span-2",
  },
  {
    slug: "air-arabia-a320",
    image: "/images/air-arabia/air-arabia-a320-3.jpeg",
    caption: "Air Arabia A320 · Shelf Display",
    span: "",
  },
  {
    slug: "etihad-a380",
    image: "/images/etihad/etihad-a380-3.jpeg",
    caption: "Etihad A380 · Wall-Mounted",
    span: "",
  },
];

export function HomeGallery() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="mb-12">
          <h2 className="font-headline text-4xl uppercase mb-2">On The Wall</h2>
          <div className="h-1 w-24 yellow-gradient" />
        </div>
        <RevealGroup className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {items.map((item) => (
            <RevealItem
              key={item.slug}
              className={`${item.span} relative h-[400px] md:h-[500px] overflow-hidden group`}
            >
              <Link href={`/product/${item.slug}`} className="block w-full h-full">
                <Image
                  src={item.image}
                  alt={item.caption}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <span className="text-white font-headline uppercase">
                    {item.caption}
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
