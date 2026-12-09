import { Container, PageHero, SectionTitle } from "@/src/components/common";
import { Awards } from "@/src/components/home/awards";
import { Timeline } from "@/src/components/home/timeline";
import { PeopleGroupSection } from "@/src/components/people/peopleGroupSection";
import { aboutSeed } from "@/src/data/seeds/about.seed";
import { awardsSeed } from "@/src/data/seeds/awards.seed";
import { competitionSeed } from "@/src/data/seeds/competition.seed";
import { ecosystemSeed } from "@/src/data/seeds/ecosystem.seed";
import { judgesSeed } from "@/src/data/seeds/judges.seed";
import { guestMentorsSeed, mainMentorsSeed } from "@/src/data/seeds/mentors.seed";
import { cuocThiSeed } from "@/src/data/seeds/pages.seed";
import { timelineSeed } from "@/src/data/seeds/timeline.seed";
import "@/src/css/pages.css";

/**
 * Competition overview view covering PDF Pages 06-14, 17-19:
 * Eligibility, 100% Selection Criteria, Training & Academy, Awards, Post-Program Values,
 * Judges, Main & Guest Mentors, and Tentative Timeline.
 */
export function CuocThi() {
  return (
    <>
      <PageHero data={cuocThiSeed.hero} />

      <section
        aria-labelledby="cuoc-thi-criteria-heading"
        className="ml-page-section ml-page-section--ivory"
      >
        <Container size="default">
          <SectionTitle
            id="cuoc-thi-criteria-heading"
            eyebrow="Proposal Trang 06–07"
            heading="Đối tượng & Tiêu chí tuyển chọn"
            description={aboutSeed.positioningQuote}
            align="left"
            headingAs="h2"
            tone="on-light"
          />

          <p className="ml-page-notice" role="note">
            {cuocThiSeed.regulationsNotice}
          </p>

          <div className="ml-criteria-grid">
            {competitionSeed.criteria.map((item) => (
              <article key={item.id} className="ml-criteria-row">
                <span className="ml-criteria-weight">
                  {item.weightPercent}%
                </span>
                <div>
                  <h3 className="ml-policy-card__title">{item.label}</h3>
                  <p className="ml-policy-card__desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ml-editorial-split">
            <article className="ml-policy-card">
              <span className="ml-policy-card__status">Thông tin dự thi</span>
              <h3 className="ml-policy-card__title">Đối tượng &amp; Điều kiện</h3>
              <ul className="ml-editorial-list">
                <li>
                  <strong>Đối tượng:</strong> {competitionSeed.eligibilityTarget}
                </li>
                <li>
                  <strong>Độ tuổi:</strong> {competitionSeed.eligibilityAge}
                </li>
                <li>
                  <strong>Đáp ứng:</strong>{" "}
                  {competitionSeed.eligibilityRequirements}
                </li>
                <li>
                  <strong>Phương pháp tuyển chọn:</strong>{" "}
                  {competitionSeed.recruitmentMethod}
                </li>
              </ul>
            </article>

            <article className="ml-policy-card">
              <span className="ml-policy-card__status">Ưu tiên xét chọn</span>
              <h3 className="ml-policy-card__title">
                {competitionSeed.priorityHeading}
              </h3>
              <ul className="ml-editorial-list">
                {competitionSeed.priorityCriteria.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </Container>
      </section>

      <section
        aria-labelledby="academy-heading"
        className="ml-page-section ml-page-section--paper"
      >
        <Container size="default">
          <SectionTitle
            id="academy-heading"
            eyebrow={ecosystemSeed.academyHeading}
            heading={ecosystemSeed.academyTitle}
            description={ecosystemSeed.academyIntro}
            align="center"
            headingAs="h2"
            tone="on-light"
          />

          <div className="ml-criteria-grid ml-section-body-gap">
            {ecosystemSeed.academyModules.map((mod) => (
              <article key={mod.step} className="ml-criteria-row">
                <span className="ml-criteria-weight">0{mod.step}</span>
                <div>
                  <h3 className="ml-policy-card__title">{mod.title}</h3>
                  <p className="ml-policy-card__desc">{mod.description}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <Awards data={awardsSeed} />

      <section
        aria-labelledby="beyond-heading"
        className="ml-page-section ml-page-section--ivory"
      >
        <Container size="default">
          <SectionTitle
            id="beyond-heading"
            eyebrow="Hoạt động sau cuộc thi (Trang 13)"
            heading={aboutSeed.beyondHeading}
            description={aboutSeed.beyondIntro}
            align="center"
            headingAs="h2"
            tone="on-light"
          />

          <div className="ml-policy-grid ml-section-body-gap">
            {aboutSeed.beyondItems.map((item) => (
              <article key={item.id} className="ml-policy-card">
                <h3 className="ml-policy-card__title">{item.title}</h3>
                <p className="ml-policy-card__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <PeopleGroupSection
        id="ban-giam-khao"
        data={judgesSeed}
        layout="standard"
        surface="forest"
      />
      <PeopleGroupSection
        id="mentor-chinh"
        data={mainMentorsSeed}
        layout="five"
        surface="olive"
      />
      <PeopleGroupSection
        id="mentor-khach-moi"
        data={guestMentorsSeed}
        layout="five"
        surface="forest"
      />

      <Timeline data={timelineSeed} />
    </>
  );
}
