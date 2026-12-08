import { Container, PageHero, SectionTitle } from "@/src/components/common";
import { Awards } from "@/src/components/home/awards";
import { Timeline } from "@/src/components/home/timeline";
import { awardsSeed } from "@/src/data/seeds/awards.seed";
import { cuocThiSeed } from "@/src/data/seeds/pages.seed";
import { timelineSeed } from "@/src/data/seeds/timeline.seed";
import "@/src/css/pages.css";

/**
 * Competition overview view separating official rules status from tentative schedule.
 */
export function CuocThi() {
  return (
    <>
      <PageHero data={cuocThiSeed.hero} />

      <section
        aria-labelledby="cuoc-thi-policy-heading"
        className="ml-page-section ml-page-section--ivory"
      >
        <Container size="default">
          <SectionTitle
            id="cuoc-thi-policy-heading"
            eyebrow="Quy chế & Tuyển chọn"
            heading="Đối tượng, Tiêu chí & Thể lệ"
            align="left"
            headingAs="h2"
            tone="on-light"
          />

          <p className="ml-page-notice" role="note">
            {cuocThiSeed.regulationsNotice}
          </p>

          <div className="ml-policy-grid">
            {cuocThiSeed.policyBlocks.map((block) => (
              <article key={block.id} className="ml-policy-card">
                <span className="ml-policy-card__status">
                  {block.statusLabel}
                </span>
                <h3 className="ml-policy-card__title">{block.title}</h3>
                <p className="ml-policy-card__desc">{block.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Awards data={awardsSeed} />
      <Timeline data={timelineSeed} />
    </>
  );
}
