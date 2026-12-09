import { Container } from "@/src/components/common";
import "@/src/css/about/aboutIntroSection.css";

interface AboutIntroSectionProps {
  eyebrow: string;
  heading: string;
  body: string;
  imageSrc: string | null;
  imageAlt: string;
}

/**
 * Editorial 50:50 program introduction dedicated to /gioi-thieu (Proposal PDF Slide 06).
 */
export function AboutIntroSection({
  eyebrow,
  heading,
  body,
  imageSrc,
  imageAlt,
}: AboutIntroSectionProps) {
  return (
    <section aria-labelledby="about-intro-heading" className="ml-about-intro">
      <Container size="default">
        <div className="ml-about-intro__grid">
          <div className="ml-about-intro__media" aria-hidden="true" />

          <div className="ml-about-intro__content">
            <p className="ml-about-intro__eyebrow">{eyebrow}</p>
            <h2 id="about-intro-heading" className="ml-about-intro__heading">
              {heading}
            </h2>
            <p className="ml-about-intro__body">{body}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
