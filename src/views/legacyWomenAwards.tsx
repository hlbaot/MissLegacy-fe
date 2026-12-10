import Image from "next/image";
import { Container, PageHero, SectionTitle } from "@/src/components/common";
import { CallToAction } from "@/src/components/home/callToAction";
import { ctaSeed } from "@/src/data/seeds/cta.seed";
import { ecosystemSeed } from "@/src/data/seeds/ecosystem.seed";
import "@/src/css/pages.css";
import "@/src/css/legacyWomenAwards.css";

/**
 * Dedicated Legacy Women Awards subpage:
 * - Ý nghĩa & Đối tượng tôn vinh (verified from Proposal PDF Page 5)
 * - Thể lệ & Tiêu chí đánh giá (explicitly marked pending official BTC publication)
 */
export function LegacyWomenAwards() {
  const { legacyWomenAwards } = ecosystemSeed;

  return (
    <>
      <PageHero
        data={{
          eyebrow: legacyWomenAwards.slogan,
          title: legacyWomenAwards.englishName,
          description: legacyWomenAwards.intro,
        }}
      />

      <section
        id="y-nghia"
        aria-labelledby="lwa-meaning-heading"
        className="ml-page-section ml-page-section--ivory"
      >
        <Container size="default">
          <div className="ml-editorial-split">
            <div className="ml-editorial-stack">
              <SectionTitle
                id="lwa-meaning-heading"
                eyebrow="Ý nghĩa giải thưởng"
                heading={legacyWomenAwards.title}
                description={legacyWomenAwards.intro}
                align="left"
                headingAs="h2"
                tone="on-light"
              />
              <ul className="ml-editorial-list">
                {legacyWomenAwards.targetGroups.map((group) => (
                  <li key={group}>{group}</li>
                ))}
              </ul>
              <p className="ml-lwa-note">{legacyWomenAwards.ceremonyNote}</p>
            </div>

            <div className="ml-lwa-visual">
              <Image
                src="/images/legacyWomen.png"
                alt="Legacy Women Awards – Vinh danh Phụ nữ Kiến tạo Di sản"
                width={1448}
                height={1086}
                className="ml-lwa-image"
              />
            </div>
          </div>
        </Container>
      </section>

      <section
        id="the-le-tieu-chi"
        aria-labelledby="lwa-rules-heading"
        className="ml-page-section ml-page-section--forest"
      >
        <Container size="default">
          <div className="ml-lwa-governance-header">
            <SectionTitle
              id="lwa-rules-heading"
              eyebrow="Quy chế & Đánh giá"
              heading="Thể lệ & Tiêu chí đánh giá"
              align="center"
              headingAs="h2"
              tone="on-dark"
            />
          </div>

          <div className="ml-lwa-governance-grid">
            <article className="ml-lwa-card">
              <p className="ml-lwa-card__eyebrow">Mục 01</p>
              <h3 className="ml-lwa-card__title">Thể lệ giải thưởng</h3>
              <p className="ml-lwa-card__status">
                Đang chờ Ban Tổ Chức ban hành văn bản chính thức. Tài liệu
                Proposal hiện tại (Trang 05) mới xác nhận nhóm đối tượng tôn
                vinh và hình thức lồng ghép lễ trao giải trong Đêm Chung kết
                (Tập 5), chưa công bố quy chế đề cử và hồ sơ chi tiết.
              </p>
            </article>

            <article className="ml-lwa-card">
              <p className="ml-lwa-card__eyebrow">Mục 02</p>
              <h3 className="ml-lwa-card__title">Tiêu chí đánh giá</h3>
              <p className="ml-lwa-card__status">
                Đang chờ Hội đồng Cố vấn &amp; Ban Tổ Chức công bố chính thức.
                Thang điểm, điều kiện xét duyệt và quy trình thẩm định sẽ được
                cập nhật nguyên văn ngay khi có thông báo phê duyệt.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <CallToAction data={ctaSeed} />
    </>
  );
}
