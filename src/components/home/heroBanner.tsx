import { Button, Container } from "@/src/components/common";
import type { HeroBannerData } from "@/src/types/home.type";
import "@/src/css/home/heroBanner.css";

interface HeroBannerProps {
  data: HeroBannerData;
}

/**
 * Full-width editorial hero banner following PDF Page 01 composition:
 * Left-aligned metallic gold serif display typography + brand title + slogans + CTAs,
 * preserving the right-hand Thủy Đình architecture in /images/backgrounds/home-hero.webp.
 */
export function HeroBanner({ data }: HeroBannerProps) {
  return (
    <section aria-labelledby="hero-heading" className="ml-hero">
      <Container size="default">
        <div className="ml-hero__content">
          <h1 id="hero-heading" className="ml-hero__title">
            <span className="ml-hero__title-line">Đại Sứ</span>
            <span className="ml-hero__title-line">Tinh Hoa Sắc Việt</span>
          </h1>

          <p className="ml-hero__brand-name">{data.eyebrow}</p>

          <div className="ml-hero__slogans">
            <p className="ml-hero__slogan-vi">{data.sloganVi}</p>
            <p className="ml-hero__slogan-en">{data.sloganEn}</p>
          </div>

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
        </div>
      </Container>
    </section>
  );
}
