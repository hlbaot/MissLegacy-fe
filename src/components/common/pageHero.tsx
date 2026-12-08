import { Container } from "@/src/components/common/container";
import type { PageHeroData } from "@/src/types/pages.type";
import "@/src/css/common/pageHero.css";

interface PageHeroProps {
  data: PageHeroData;
}

/**
 * Shared Forest-to-Tropical Green page header banner for public inner routes.
 */
export function PageHero({ data }: PageHeroProps) {
  return (
    <section aria-labelledby="page-hero-title" className="ml-page-hero">
      <Container size="default">
        <p className="ml-page-hero__eyebrow">{data.eyebrow}</p>
        <h1 id="page-hero-title" className="ml-page-hero__title">
          {data.title}
        </h1>
        <p className="ml-page-hero__description">{data.description}</p>
      </Container>
    </section>
  );
}
