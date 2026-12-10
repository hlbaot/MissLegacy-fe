import Image from "next/image";
import { AboutHeroBanner } from "@/src/components/about/aboutHeroBanner";
import { AboutIntroSection } from "@/src/components/about/aboutIntroSection";
import { Container, SectionTitle } from "@/src/components/common";
import { CallToAction } from "@/src/components/home/callToAction";
import { StrategicPillars } from "@/src/components/gioi-thieu/strategicPillars";
import { Awards } from "@/src/components/home/awards";
import { Ecosystem } from "@/src/components/home/ecosystem";
import { Introduction } from "@/src/components/home/introduction";
import { DirectorSection } from "@/src/components/people/directorSection";
import { PeopleGroupSection } from "@/src/components/people/peopleGroupSection";
import { aboutSeed } from "@/src/data/seeds/about.seed";
import { advisorsSeed } from "@/src/data/seeds/advisors.seed";
import { awardsSeed } from "@/src/data/seeds/awards.seed";
import { ctaSeed } from "@/src/data/seeds/cta.seed";
import { directorsSeed } from "@/src/data/seeds/directors.seed";
import { ecosystemSeed } from "@/src/data/seeds/ecosystem.seed";
import { homeSeed } from "@/src/data/seeds/home.seed";
import { organizersSeed } from "@/src/data/seeds/organizers.seed";
import "@/src/css/pages.css";

/**
 * Full About Miss Legacy view combining dedicated Slide 35/01 banner, Slide 06 intro,
 * 5 pillars, Legacy Women Awards (Page 5), Organizers (Page 15), Advisors (Page 16), and Chief Director (Page 20).
 */
export function GioiThieu() {
  const { legacyWomenAwards } = ecosystemSeed;
  const chiefDirector = directorsSeed[0];

  return (
    <>
      <AboutHeroBanner
        title="Đại sứ Tinh hoa Sắc Việt"
        sloganVi={homeSeed.hero.sloganVi}
        sloganEn={homeSeed.hero.sloganEn}
      />
      <AboutIntroSection
        eyebrow="GIỚI THIỆU CHƯƠNG TRÌNH"
        heading="Miss Legacy"
        body={aboutSeed.positioningQuote}
        imageSrc="/images/image.png"
        imageAlt="Cảnh quan sông nước Ninh Bình – Slide 06 PDF"
      />
      <Introduction data={homeSeed.introduction} />
      <StrategicPillars pillars={homeSeed.mission.pillars} />
      <Ecosystem data={homeSeed.ecosystem} />
      <Awards data={awardsSeed} layout="home" />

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

            <div className="flex items-center justify-center">
              <Image
                src="/images/hoa_sen.png"
                alt="Vinh danh Phụ nữ Kiến tạo Di sản – Legacy Women Awards (Trang 05)"
                width={1291}
                height={1218}
                className="w-full max-w-[520px] h-auto block object-contain"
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
