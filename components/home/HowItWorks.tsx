"use client";

import dynamic from "next/dynamic";
import { PRODUCTS } from "@/data/products";
import { ProductImage } from "@/components/ProductImage";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/data/site";

const ScrollStack = dynamic(() => import("@/components/ScrollStack").then((m) => m.default), { ssr: false });
const ScrollStackItem = dynamic(() => import("@/components/ScrollStack").then((m) => m.ScrollStackItem), {
  ssr: false,
});

const balanceStandard = SITE.standardPriceAED - SITE.depositAED;
const balanceCustomized = SITE.standardPriceAED + SITE.customizationAddOnAED - SITE.depositAED;

const STEPS = [
  {
    title: "Pick your frame",
    body: "Browse the collection and choose the livery — nine aircraft, standard or customized plaque.",
  },
  {
    title: "Add it to your cart",
    body: "Set the variant and quantity, then head to checkout when you're ready.",
  },
  {
    title: "Confirm on WhatsApp",
    body: "Checkout hands off to WhatsApp — we confirm the order details with you directly, no forms.",
  },
  {
    title: `Pay the ${SITE.depositAED} AED deposit`,
    body: "A small deposit locks in your build slot and gets assembly started in our Dubai workshop.",
  },
  {
    title: "We send proof photos",
    body: "Before it ships, we photograph the finished piece and send it over for your approval.",
  },
  {
    title: `Pay the ${balanceStandard}–${balanceCustomized} AED balance`,
    body: `Once you approve the photos, settle the rest — ${balanceStandard} AED for standard, ${balanceCustomized} AED for a customized plaque.`,
  },
  {
    title: "It ships to you",
    body: "Courier or self-collection from our Dubai base — either way, it arrives ready to hang.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-white">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop pt-24 md:pt-[calc(var(--spacing-section)*1.3)]">
        <Reveal className="text-center mb-4">
          <p className="eyebrow font-headline">How it works</p>
          <h2 className="font-headline font-semibold text-display-2xl text-black mt-4 max-w-[16ch] mx-auto">
            From your order to your wall.
          </h2>
        </Reveal>
      </div>

      <ScrollStack useWindowScroll className="max-w-[1080px] mx-auto px-margin-mobile md:px-margin-desktop">
        {STEPS.map((step, i) => {
          const product = PRODUCTS[i % PRODUCTS.length];
          return (
            <ScrollStackItem
              key={step.title}
              itemClassName="ground-mist rounded-3xl p-8 md:p-14 flex flex-col md:flex-row gap-8 md:gap-16 items-center"
            >
              <div className="w-48 md:w-72 shrink-0">
                <ProductImage src={product.images[0]} alt={product.name} sizes="288px" />
              </div>
              <div>
                <span className="font-data-mono text-sm text-primary-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-headline font-semibold text-display-md text-black mt-3 mb-3">
                  {step.title}
                </h3>
                <p className="font-body text-lg text-gray-600 max-w-[42ch]">{step.body}</p>
              </div>
            </ScrollStackItem>
          );
        })}
      </ScrollStack>
    </section>
  );
}
