import type { ContentProvenance } from "@/src/types/layout.type";

export type NewsCategory =
  | "Tin Miss Legacy"
  | "Thông báo BTC"
  | "Hành trình thí sinh"
  | "Văn hóa, di sản"
  | "Truyền hình thực tế"
  | "Báo chí"
  | "Nhà tài trợ và đối tác";

export interface NewsArticleItem {
  id: string;
  slug?: string;
  category: NewsCategory;
  title: string;
  excerpt: string;
  thumbnailUrl: string | null;
  thumbnailAlt: string;
  publishedAt: string | null;
  author: string | null;
  href: string | null;
  isPreview?: boolean;
  provenance: ContentProvenance;
}

export interface NewsSectionData {
  eyebrow: string;
  heading: string;
  description: string;
  categories: NewsCategory[];
  emptyStateTitle: string;
  emptyStateDescription: string;
  articles: NewsArticleItem[];
}
