import { Button, Container, ImagePlaceholder } from "@/src/components/common";
import type { HeroBannerData } from "@/src/types/home.type";
import "@/src/css/home/heroBanner.css";

interface HeroBannerProps {
  data: HeroBannerData;
}

/**
 * Primary homepage hero banner with brand identity, slogans, program-status-aware CTAs, and key visual frame.
 */
export function HeroBanner({ data }: HeroBannerProps) {
  const gatedStatusNotes = data.ctas
    .filter((cta) => cta.enabled && !cta.isAvailable && cta.statusNote)
    .map((cta) => cta.statusNote)
    .filter((note): note is string => Boolean(note));

  return (
    <section aria-labelledby="hero-heading" className="ml-hero">
      <Container size="default">
        <div className="ml-hero__grid">
          <div className="ml-hero__content">
            <p className="ml-hero__eyebrow">{data.eyebrow}</p>
            <h1 id="hero-heading" className="ml-hero__title">
              {data.title}
            </h1>

            <div className="ml-hero__slogans">
              <p className="ml-hero__slogan-vi">{data.sloganVi}</p>
              <p className="ml-hero__slogan-en">{data.sloganEn}</p>
            </div>

            <p className="ml-hero__description">{data.description}</p>

            <div className="ml-hero__ctas">
              {data.ctas.map((cta) =>
                cta.enabled ? (
                  <Button
                    key={cta.id}
                    variant={cta.variant}
                    size="md"
                    tone="on-dark"
                    href={cta.isAvailable && cta.href ? cta.href : undefined}
                    disabled={!cta.isAvailable || !cta.href}
                    title={cta.statusNote}
                  >
                    {cta.label}
                  </Button>
                ) : null
              )}
            </div>

            {gatedStatusNotes.length > 0 ? (
              <p className="ml-hero__status-note">
                Trạng thái hiện tại: {gatedStatusNotes.join(" · ")}.
              </p>
            ) : null}
          </div>

          <div className="ml-hero__visual">
            <ImagePlaceholder
              aspectRatio="4/5"
              label={data.keyVisualLabel}
              tone="on-dark"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
