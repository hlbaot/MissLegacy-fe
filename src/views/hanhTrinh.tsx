import { Container, PageHero, SectionTitle } from "@/src/components/common";
import { Gallery } from "@/src/components/home/gallery";
import { RealityShow } from "@/src/components/home/realityShow";
import { Timeline } from "@/src/components/home/timeline";
import { gallerySeed } from "@/src/data/seeds/gallery.seed";
import { hanhTrinhSeed } from "@/src/data/seeds/pages.seed";
import {
  broadcastChannelsSeed,
  realityShowEpisodesDetail,
  realityShowSeed,
} from "@/src/data/seeds/realityShow.seed";
import { timelineSeed } from "@/src/data/seeds/timeline.seed";
import "@/src/css/pages.css";

/**
 * Journey & Reality Show view covering PDF Pages 14, 21-27:
 * Tentative timeline, 5 episodes overview + verbatim details, broadcast channels, and gallery.
 */
export function HanhTrinh() {
  const primaryChannels = broadcastChannelsSeed.filter(
    (item) => item.group === "primary"
  );
  const parallelChannels = broadcastChannelsSeed.filter(
    (item) => item.group === "parallel"
  );

  return (
    <>
      <PageHero data={hanhTrinhSeed.hero} />
      <Timeline data={timelineSeed} showJourneyCta={false} />
      <RealityShow data={realityShowSeed} />

      <section
        aria-labelledby="episodes-detail-heading"
        className="ml-page-section ml-page-section--paper"
      >
        <Container size="default">
          <SectionTitle
            id="episodes-detail-heading"
            eyebrow="Nội dung chi tiết 05 tập (Trang 23–27)"
            heading="Chi tiết các tập Truyền hình thực tế"
            align="left"
            headingAs="h2"
            tone="on-light"
          />

          <div className="ml-editorial-stack ml-section-body-gap">
            {realityShowEpisodesDetail.map((episode) => (
              <article key={episode.id} className="ml-episode-detail-card">
                <span className="ml-policy-card__status">
                  {episode.episodeNumber} · Dự kiến {episode.airDateLabel}
                </span>
                <h3 className="ml-policy-card__title">{episode.title}</h3>
                <p className="ml-policy-card__desc">{episode.synopsis}</p>
                <ul className="ml-editorial-list">
                  {episode.details.map((detail) => (
                    <li key={detail.label}>
                      <strong>{detail.label}:</strong> {detail.content}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="broadcast-channels-heading"
        className="ml-page-section ml-page-section--ivory"
      >
        <Container size="default">
          <SectionTitle
            id="broadcast-channels-heading"
            eyebrow="Proposal Trang 22"
            heading="Kênh phát sóng chính thức"
            description="Phát sóng đa nền tảng - lan tỏa đa chiều - Kết nối cộng đồng - đưa Tinh hoa Việt vươn xa."
            align="left"
            headingAs="h2"
            tone="on-light"
          />

          <div className="ml-editorial-stack ml-section-sub-gap">
            <h3 className="ml-policy-card__title">Phát trên các kênh chính</h3>
            <ul className="ml-channels-grid">
              {primaryChannels.map((ch) => (
                <li key={ch.id} className="ml-channel-item">
                  {ch.name}
                </li>
              ))}
            </ul>

            <h3 className="ml-policy-card__title ml-section-heading-gap">
              Phát song song trên các kênh khác
            </h3>
            <ul className="ml-channels-grid">
              {parallelChannels.map((ch) => (
                <li key={ch.id} className="ml-channel-item">
                  {ch.name}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <div className="ml-page-section ml-page-section--paper">
        <Container size="default">
          <Gallery data={gallerySeed} />
        </Container>
      </div>
    </>
  );
}
