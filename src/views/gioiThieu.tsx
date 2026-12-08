import {
  Container,
  ImagePlaceholder,
  PageHero,
  SectionTitle,
} from "@/src/components/common";
import { CallToAction } from "@/src/components/home/callToAction";
import { Ecosystem } from "@/src/components/home/ecosystem";
import { Introduction } from "@/src/components/home/introduction";
import { Mission } from "@/src/components/home/mission";
import { DirectorSection } from "@/src/components/people/directorSection";
import { PeopleGroupSection } from "@/src/components/people/peopleGroupSection";
import { advisorsSeed } from "@/src/data/seeds/advisors.seed";
import { ctaSeed } from "@/src/data/seeds/cta.seed";
import { directorsSeed } from "@/src/data/seeds/directors.seed";
import { ecosystemSeed } from "@/src/data/seeds/ecosystem.seed";
import { homeSeed } from "@/src/data/seeds/home.seed";
import { organizersSeed } from "@/src/data/seeds/organizers.seed";
import { gioiThieuSeed } from "@/src/data/seeds/pages.seed";
import "@/src/css/pages.css";

/**
 * Full About Miss Legacy view combining editorial positioning, 5 pillars,
 * Legacy Women Awards (Page 5), Organizers (Page 15), Advisors (Page 16), and Chief Director (Page 20).
 */
export function GioiThieu() {
  const { legacyWomenAwards } = ecosystemSeed;
  const chiefDirector = directorsSeed[0];

  return (
    <>
      <PageHero data={gioiThieuSeed.hero} />
      <Introduction data={homeSeed.introduction} />
      <Mission data={homeSeed.mission} />
      <Ecosystem data={homeSeed.ecosystem} />

      <section
        id="legacy-women-awards"
        aria-labelledby="lwa-heading"
        className="ml-page-section ml-page-section--forest"
      >
        <Container size="default">
          <div className="ml-editorial-split">
            <div className="ml-editorial-stack">
              <SectionTitle
                id="lwa-heading"
                eyebrow={legacyWomenAwards.slogan}
                heading={legacyWomenAwards.title}
                description={legacyWomenAwards.intro}
                align="left"
                headingAs="h2"
                tone="on-dark"
              />
              <ul className="ml-editorial-list ml-editorial-list--on-dark">
                {legacyWomenAwards.targetGroups.map((group) => (
                  <li key={group}>{group}</li>
                ))}
              </ul>
              <p className="ml-section-title__description">
                {legacyWomenAwards.ceremonyNote}
              </p>
            </div>

            <div>
              <ImagePlaceholder
                aspectRatio="4/3"
                label="Vinh danh Phụ nữ Kiến tạo Di sản – Legacy Women Awards (Trang 05)"
                tone="on-dark"
              />
            </div>
          </div>
        </Container>
      </section>

      <PeopleGroupSection
        id="ban-to-chuc"
        data={organizersSeed}
        layout="leadership-split"
        surface="forest"
      />
      <PeopleGroupSection
        id="ban-co-van"
        data={advisorsSeed}
        layout="standard"
        surface="olive"
      />
      {chiefDirector ? <DirectorSection director={chiefDirector} /> : null}

      <CallToAction data={ctaSeed} />
    </>
  );
}
