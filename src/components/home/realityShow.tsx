import Image from "next/image";
import {
  Container,
  ImagePlaceholder,
  SectionTitle,
} from "@/src/components/common";
import type { RealityShowData } from "@/src/types/media.type";
import "@/src/css/home/realityShow.css";

interface RealityShowProps {
  data: RealityShowData;
}

/**
 * Editorial showcase for the 5 scheduled Miss Legacy reality show episodes.
 */
export function RealityShow({ data }: RealityShowProps) {
  if (data.episodes.length === 0) {
    return null;
  }

  return (
    <section
      id="truyen-hinh-thuc-te"
      aria-labelledby="reality-show-heading"
      className="ml-reality-show"
    >
      <Container size="default">
        <div className="ml-reality-show__header">
          <SectionTitle
            id="reality-show-heading"
            eyebrow={data.eyebrow}
            heading={data.heading}
            description={data.description}
            align="center"
            headingAs="h2"
            tone="on-light"
          />
        </div>

        <div className="ml-reality-show__grid">
          {data.episodes.map((episode, index) => (
            <article
              key={episode.id}
              className={`ml-episode-card ${
                index >= 3 ? "ml-episode-card--wide" : ""
              }`}
            >
              <div className="ml-episode-card__media">
                {episode.thumbnailUrl ? (
                  <Image
                    src={episode.thumbnailUrl}
                    alt={episode.thumbnailAlt}
                    width={960}
                    height={540}
                    className="ml-episode-card__thumb"
                  />
                ) : (
                  <ImagePlaceholder
                    aspectRatio="16/9"
                    label={episode.thumbnailAlt}
                    tone="on-light"
                  />
                )}
              </div>

              <div className="ml-episode-card__body">
                <div className="ml-episode-card__meta">
                  <span className="ml-episode-card__number">
                    {episode.episodeNumber}
                  </span>
                  <time className="ml-episode-card__date">
                    {episode.airDateLabel}
                  </time>
                </div>

                <h3 className="ml-episode-card__title">{episode.title}</h3>
                <p className="ml-episode-card__synopsis">{episode.synopsis}</p>

                <div className="ml-episode-card__footer">
                  <span className="ml-episode-card__status">
                    {episode.statusLabel}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
