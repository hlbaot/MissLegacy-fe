import Image from "next/image";
import { Container } from "@/src/components/common";
import type { MediaPatronItem } from "@/src/types/partner.type";
import "@/src/css/home/mediaPatronageSection.css";

interface MediaPatronageSectionProps {
  heading: string;
  patrons: MediaPatronItem[];
}

/**
 * Dedicated Media Patronage section modeled after Proposal PDF Page 32:
 * Light heritage background, Brand Olive italic serif heading, gold hairline divider,
 * and balanced two-column showcase for the 2 official media patrons.
 */
export function MediaPatronageSection({
  heading,
  patrons,
}: MediaPatronageSectionProps) {
  if (patrons.length === 0) {
    return null;
  }

  return (
    <section
      id="bao-tro-truyen-thong"
      aria-labelledby="media-patronage-heading"
      className="ml-media-patronage"
    >
      <Container size="default">
        <header className="ml-media-patronage__header">
          <h2
            id="media-patronage-heading"
            className="ml-media-patronage__heading"
          >
            {heading}
          </h2>
          <div className="ml-media-patronage__divider" aria-hidden="true">
            <span className="ml-media-patronage__line" />
            <span className="ml-media-patronage__emblem" />
            <span className="ml-media-patronage__line" />
          </div>
        </header>

        <div className="ml-media-patronage__grid">
          {patrons.map((patron) => (
            <article
              key={patron.id}
              aria-label={patron.name}
              className="ml-media-patronage__card"
            >
              {patron.logo ? (
                <Image
                  src={patron.logo}
                  alt={patron.logoAlt}
                  width={340}
                  height={96}
                  className="ml-media-patronage__logo"
                />
              ) : (
                <h3 className="ml-media-patronage__name">{patron.name}</h3>
              )}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
