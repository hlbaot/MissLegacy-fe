import { Container } from "@/src/components/common";
import "@/src/css/about/aboutHeroBanner.css";

interface AboutHeroBannerProps {
  eyebrow?: string;
  title: string;
  sloganVi: string;
  sloganEn: string;
}

/**
 * Centered full-width hero banner dedicated to /gioi-thieu.
 * Ready for Slide 35 background image via --about-hero-bg-image without affecting other pages.
 */
export function AboutHeroBanner({
  eyebrow,
  title,
  sloganVi,
  sloganEn,
}: AboutHeroBannerProps) {
  return (
    <section aria-labelledby="about-hero-title" className="ml-about-hero">
      <Container size="default">
        <div className="ml-about-hero__inner">
          {eyebrow ? <p className="ml-about-hero__eyebrow">{eyebrow}</p> : null}
          <h1 id="about-hero-title" className="ml-about-hero__title">
            {title}
          </h1>
          <p className="ml-about-hero__slogan-vi">{sloganVi}</p>
          <p className="ml-about-hero__slogan-en">{sloganEn}</p>
        </div>
      </Container>
    </section>
  );
}
