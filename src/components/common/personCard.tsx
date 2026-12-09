import Image from "next/image";
import { ImagePlaceholder } from "@/src/components/common/imagePlaceholder";
import type { PersonRecord } from "@/src/types/person.type";
import "@/src/css/common/personCard.css";

export interface PersonCardProps extends Pick<
  PersonRecord,
  "image" | "imageAlt" | "imageFit" | "imagePosition" | "name" | "role" | "title" | "description"
> {
  imageSizes?: string;
}

/**
 * Editorial portrait card modeled after Proposal PDF Pages 15-19:
 * Vertical 3:4 portrait with top-aligned framing and warm metallic gold caption band.
 */
export function PersonCard({
  image,
  imageAlt,
  imageFit,
  imagePosition,
  imageSizes = "100vw",
  name,
  role,
  title,
  description,
}: PersonCardProps) {
  const mediaClassName = image && imageFit === "contain"
    ? "ml-person-card__media ml-person-card__media--contain"
    : "ml-person-card__media";

  return (
    <article className="ml-person-card">
      <div className={mediaClassName}>
        {image ? (
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes={imageSizes}
            className="ml-person-card__img"
            style={{ objectPosition: imagePosition }}
          />
        ) : (
          <ImagePlaceholder
            aspectRatio="3/4"
            label={imageAlt}
            tone="on-dark"
          />
        )}
      </div>

      <div className="ml-person-card__caption">
        <p className="ml-person-card__role">{role}</p>
        <h3 className="ml-person-card__name">{name}</h3>
        {title && title !== name ? (
          <p className="ml-person-card__title">{title}</p>
        ) : null}
        {description ? (
          <p className="ml-person-card__desc">{description}</p>
        ) : null}
      </div>
    </article>
  );
}
