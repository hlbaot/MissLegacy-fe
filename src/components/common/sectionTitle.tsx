import type { SectionTitleProps } from "@/src/types/common.type";
import "@/src/css/common/sectionTitle.css";

/**
 * Editorial section header with optional eyebrow, heading, and description.
 */
export function SectionTitle({
  eyebrow,
  heading,
  description,
  align = "left",
  headingAs: HeadingTag = "h2",
  tone = "on-dark",
  className,
  id,
}: SectionTitleProps) {
  const classes = [
    "ml-section-title",
    `ml-section-title--${align}`,
    `ml-section-title--${tone}`,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <header id={id} className={classes}>
      {eyebrow ? (
        <p className="ml-section-title__eyebrow">{eyebrow}</p>
      ) : null}
      <HeadingTag className="ml-section-title__heading">{heading}</HeadingTag>
      {description ? (
        <p className="ml-section-title__description">{description}</p>
      ) : null}
    </header>
  );
}
