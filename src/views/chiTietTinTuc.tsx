import { Button, Container, PageHero } from "@/src/components/common";
import { newsSeed } from "@/src/data/seeds/news.seed";
import "@/src/css/pages.css";

interface ChiTietTinTucProps {
  slug: string;
}

/**
 * News detail view displaying a verified article or an honest unpublished notice.
 */
export function ChiTietTinTuc({ slug }: ChiTietTinTucProps) {
  const article = newsSeed.articles.find(
    (item) => item.slug === slug || item.id === slug
  );

  if (!article) {
    return (
      <>
        <PageHero
          data={{
            eyebrow: "Tin tức & Thông báo",
            title: "Bài viết chưa được phát hành",
            description:
              "Nội dung chi tiết sẽ được cập nhật khi Ban Tổ Chức chính thức đăng tải bài viết.",
          }}
        />
        <section className="ml-page-section ml-page-section--ivory">
          <Container size="default">
            <div className="ml-empty-panel">
              <h2 className="ml-empty-panel__title">
                Không tìm thấy bài viết đã phát hành
              </h2>
              <p className="ml-empty-panel__desc">
                Vui lòng quay lại trang Tin tức & Thông báo để theo dõi các cập nhật mới nhất.
              </p>
              <Button variant="primary" size="md" tone="on-light" href="/tin-tuc">
                Quay lại Tin tức
              </Button>
            </div>
          </Container>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        data={{
          eyebrow: article.category,
          title: article.title,
          description: article.excerpt,
        }}
      />
      <section className="ml-page-section ml-page-section--ivory">
        <Container size="default">
          <div className="ml-detail-back">
            <Button variant="tertiary" size="sm" tone="on-light" href="/tin-tuc">
              ← Quay lại Tin tức
            </Button>
          </div>
          <p className="ml-policy-card__desc">{article.excerpt}</p>
        </Container>
      </section>
    </>
  );
}
