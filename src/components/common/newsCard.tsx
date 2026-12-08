import Image from "next/image";
import { Button, ImagePlaceholder } from "@/src/components/common";
import type { NewsArticleItem } from "@/src/types/news.type";
import "@/src/css/common/newsCard.css";

interface NewsCardProps {
  article: NewsArticleItem;
}

/**
 * Editorial news card supporting category, optional publish date, thumbnail, and safe detail link.
 */
export function NewsCard({ article }: NewsCardProps) {
  return (
    <article className="ml-news-card">
      <div className="ml-news-card__media">
        {article.thumbnailUrl ? (
          <Image
            src={article.thumbnailUrl}
            alt={article.thumbnailAlt}
            width={960}
            height={540}
            className="ml-news-card__thumb"
          />
        ) : (
          <ImagePlaceholder
            aspectRatio="16/9"
            label={article.thumbnailAlt}
            tone="on-light"
          />
        )}
      </div>

      <div className="ml-news-card__body">
        <div className="ml-news-card__meta">
          <span className="ml-news-card__category">{article.category}</span>
          {article.publishedAt ? (
            <time className="ml-news-card__date">{article.publishedAt}</time>
          ) : null}
        </div>

        <h3 className="ml-news-card__title">{article.title}</h3>
        <p className="ml-news-card__excerpt">{article.excerpt}</p>

        <div className="ml-news-card__footer">
          <Button
            variant="tertiary"
            size="sm"
            tone="on-light"
            href={article.href ?? undefined}
            disabled={!article.href}
            title={
              article.href ? undefined : "Bài viết chi tiết đang được cập nhật"
            }
          >
            Xem chi tiết
          </Button>
        </div>
      </div>
    </article>
  );
}
