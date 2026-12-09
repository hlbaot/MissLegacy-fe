import { NewsCard, SectionTitle } from "@/src/components/common";
import type { NewsSectionData } from "@/src/types/news.type";
import "@/src/css/home/newsSection.css";

interface NewsSectionProps {
  data: NewsSectionData;
  tone?: "on-light" | "on-dark";
}

/**
 * Editorial news block displaying official categories and verified articles or an honest empty state.
 */
export function NewsSection({ data, tone = "on-light" }: NewsSectionProps) {
  return (
    <section
      id="tin-tuc"
      aria-labelledby="news-heading"
      className="ml-news-section"
    >
      <SectionTitle
        id="news-heading"
        eyebrow={data.eyebrow}
        heading={data.heading}
        description={data.description}
        align="left"
        headingAs="h2"
        tone={tone}
      />

      <ul className="ml-news-section__categories" aria-label="Danh mục tin tức">
        {data.categories.map((category) => (
          <li key={category} className="ml-news-section__category-chip">
            {category}
          </li>
        ))}
      </ul>

      {data.articles.length > 0 ? (
        <div className="ml-news-section__grid">
          {data.articles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="ml-news-section__empty" role="status">
          <h3 className="ml-news-section__empty-title">
            {data.emptyStateTitle}
          </h3>
          <p className="ml-news-section__empty-desc">
            {data.emptyStateDescription}
          </p>
        </div>
      )}
    </section>
  );
}
