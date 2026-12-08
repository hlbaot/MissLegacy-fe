import { Button, Container, ImagePlaceholder, PageHero } from "@/src/components/common";
import { contestantsSeed } from "@/src/data/seeds/contestants.seed";
import "@/src/css/pages.css";

interface ChiTietThiSinhProps {
  slug: string;
}

/**
 * Contestant detail view displaying a verified profile or an honest unpublished notice.
 */
export function ChiTietThiSinh({ slug }: ChiTietThiSinhProps) {
  const contestant = contestantsSeed.contestants.find(
    (item) => !item.isPreviewPlaceholder && (item.slug === slug || item.id === slug)
  );

  if (!contestant) {
    return (
      <>
        <PageHero
          data={{
            eyebrow: "Hồ sơ thí sinh",
            title: "Hồ sơ chưa được công bố",
            description:
              "Thông tin chi tiết thí sinh chỉ hiển thị sau khi Ban Tổ Chức công bố danh sách chính thức.",
          }}
        />
        <section className="ml-page-section ml-page-section--ivory">
          <Container size="default">
            <div className="ml-empty-panel">
              <h2 className="ml-empty-panel__title">
                Chưa có dữ liệu hồ sơ cho mã định danh này
              </h2>
              <p className="ml-empty-panel__desc">
                Vui lòng quay lại trang Danh sách thí sinh để theo dõi thông báo mới nhất từ Ban Tổ Chức.
              </p>
              <Button variant="primary" size="md" tone="on-light" href="/thi-sinh">
                Quay lại Danh sách thí sinh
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
          eyebrow: contestant.sbd,
          title: contestant.fullName,
          description: contestant.bio,
        }}
      />
      <section className="ml-page-section ml-page-section--ivory">
        <Container size="default">
          <div className="ml-detail-back">
            <Button variant="tertiary" size="sm" tone="on-light" href="/thi-sinh">
              ← Quay lại Danh sách thí sinh
            </Button>
          </div>
          <ImagePlaceholder
            aspectRatio="4/3"
            label={`Hình ảnh ${contestant.fullName} (${contestant.sbd})`}
            tone="on-light"
          />
        </Container>
      </section>
    </>
  );
}
