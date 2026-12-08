import Image from "next/image";
import { ImagePlaceholder } from "@/src/components/common/imagePlaceholder";
import "@/src/css/common/personCard.css";

export interface PersonCardProps {
  image: string | null;
  imageAlt: string;
  name: string;
  role: string;
  title: string;
  description?: string;
}

/**
 * Editorial portrait card modeled after Proposal PDF Pages 15-19:
 * Vertical 3:4 portrait with top-aligned framing and warm metallic gold caption band.
 */
export function PersonCard({
  image,
  imageAlt,
  name,
  role,
  title,
  description,
}: PersonCardProps) {
  return (
    <article className="ml-person-card">
      <div className="ml-person-card__media">
        {image ? (
          <Image
            src={image}
            alt={imageAlt}
            width={600}
            height={800}
            className="ml-person-card__img"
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
