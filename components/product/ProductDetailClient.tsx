import type { Product } from "@/data/products";
import { ProductHero } from "./ProductHero";
import { ProductGalleryBuilder } from "./ProductGalleryBuilder";
import { ProductStory } from "./ProductStory";
import { RelatedProducts } from "./RelatedProducts";

export function ProductDetailClient({ product }: { product: Product }) {
  return (
    <>
      <ProductHero product={product} />
      <ProductGalleryBuilder product={product} />
      <ProductStory />
      <RelatedProducts current={product} />
    </>
  );
}
