"use client";

import { useMemo, useState } from "react";
import { NewsCard } from "@/src/components/common";
import type { NewsCategory, NewsSectionData } from "@/src/types/news.type";

interface TinTucDirectoryProps {
  data: NewsSectionData;
}

/**
 * Client-side news category filter and article grid reusing NewsCard.
 */
export function TinTucDirectory({ data }: TinTucDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    NewsCategory | "all"
  >("all");

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "all") {
      return data.articles;
    }
    return data.articles.filter(
      (article) => article.category === selectedCategory
    );
  }, [data.articles, selectedCategory]);

  return (
    <>
      <div
        className="ml-category-tabs"
        role="tablist"
        aria-label="Lọc bài viết theo danh mục"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === "all"}
          className={`ml-category-tab ${
            selectedCategory === "all" ? "ml-category-tab--active" : ""
          }`}
          onClick={() => setSelectedCategory("all")}
        >
          Tất cả
        </button>
        {data.categories.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category}
            className={`ml-category-tab ${
              selectedCategory === category ? "ml-category-tab--active" : ""
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredArticles.length > 0 ? (
        <div className="ml-directory-grid">
          {filteredArticles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="ml-empty-panel" role="status">
          <h2 className="ml-empty-panel__title">{data.emptyStateTitle}</h2>
          <p className="ml-empty-panel__desc">{data.emptyStateDescription}</p>
        </div>
      )}
    </>
  );
}
