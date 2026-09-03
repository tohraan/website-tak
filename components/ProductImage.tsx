import Image from "next/image";

/**
 * Single source of truth for how product photography is displayed.
 *
 * Every source file is a transparent-background cut-out at one of two native
 * aspect ratios (square and 3:4), so the frame is treated as an object on the
 * page, not a picture inside a box: a square canvas keeps scale consistent,
 * `object-contain` keeps the whole piece visible, and the drop-shadow follows
 * the real silhouette rather than a rectangle.
 *
 * `variant="bare"` (the default) puts the object straight onto whatever ground
 * the section provides — no plate, no border, no card. `variant="plate"` is
 * the boxed treatment, kept for dense utility contexts like cart line items
 * where a container genuinely helps separate rows.
 */
export function ProductImage({
  src,
  alt,
  priority = false,
  sizes = "(min-width: 768px) 33vw, 100vw",
  className = "",
  variant = "bare",
  shadow = true,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  variant?: "bare" | "plate";
  shadow?: boolean;
}) {
  const plate = variant === "plate";
  return (
    <div
      className={`relative aspect-square ${plate ? "tile" : ""} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-contain ${plate ? "p-6" : ""} ${
          shadow && !plate ? "object-shadow" : ""
        }`}
      />
    </div>
  );
}
