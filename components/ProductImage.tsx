import Image from "next/image";

/**
 * Single source of truth for how product photography is displayed.
 * Source images are two different native aspect ratios (square and 3:4),
 * so every context uses a fixed square canvas + object-contain — the full
 * frame always stays visible, at a consistent scale, on a consistent
 * neutral background, regardless of the source photo's own proportions.
 */
export function ProductImage({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 768px) 33vw, 100vw",
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={`relative aspect-square bg-gray-50 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-contain p-6"
      />
    </div>
  );
}
