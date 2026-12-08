import type { ImagePlaceholderProps } from "@/src/types/common.type";
import "@/src/css/common/imagePlaceholder.css";

/**
 * Accessible visual placeholder reserving layout space for upcoming media assets.
 */
export function ImagePlaceholder({
  aspectRatio = "16/9",
  label,
  tone = "on-dark",
  className,
}: ImagePlaceholderProps) {
  const classes = [
    "ml-image-placeholder",
    `ml-image-placeholder--${tone}`,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <figure
      role="img"
      aria-label={label}
      className={classes}
      style={{ aspectRatio }}
    >
      <figcaption className="ml-image-placeholder__label">{label}</figcaption>
    </figure>
  );
}
