import { ImagePlaceholder, SectionTitle } from "@/src/components/common";
import type { GalleryData } from "@/src/types/media.type";
import "@/src/css/home/gallery.css";

interface GalleryProps {
  data: GalleryData;
  tone?: "on-light" | "on-dark";
}

/**
 * Event, training, and competition media album placeholders organized by upcoming milestones.
 */
export function Gallery({ data, tone = "on-light" }: GalleryProps) {
  return (
    <section
      id="thu-vien-tu-lieu"
      aria-labelledby="gallery-heading"
      className="ml-gallery"
    >
      <SectionTitle
        id="gallery-heading"
        eyebrow={data.eyebrow}
        heading={data.heading}
        description={data.description}
        align="left"
        headingAs="h2"
        tone={tone}
      />

      <div className="ml-gallery__grid">
        {data.albums.map((album, index) => (
          <article
            key={album.id}
            className={`ml-gallery__card ${
              index === 0 ? "ml-gallery__card--featured" : ""
            }`}
          >
            <ImagePlaceholder
              aspectRatio={album.aspectRatio}
              label={album.placeholderLabel}
              tone="on-light"
            />
            <div className="ml-gallery__meta">
              <span className="ml-gallery__category">
                {album.categoryLabel}
              </span>
              <span className="ml-gallery__status">{album.statusLabel}</span>
            </div>
            <h3 className="ml-gallery__title">{album.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
