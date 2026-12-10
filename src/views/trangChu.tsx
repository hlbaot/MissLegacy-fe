import { CallToAction } from "@/src/components/home/callToAction";
import { HeroBanner } from "@/src/components/home/heroBanner";
import { HomepageMotion } from "@/src/components/home/homepageMotion";
import { JudgesMentors } from "@/src/components/home/judgesMentors";
import { MediaPatronageSection } from "@/src/components/home/mediaPatronageSection";
import { MissionOverview } from "@/src/components/home/missionOverview";
import { NewsLibraryLinks } from "@/src/components/home/newsLibraryLinks";
import { ProgramTrailer } from "@/src/components/home/programTrailer";
import { Sponsors } from "@/src/components/home/sponsors";
import { Timeline } from "@/src/components/home/timeline";
import { ctaSeed } from "@/src/data/seeds/cta.seed";
import { homeSeed, programTrailerSeed } from "@/src/data/seeds/home.seed";
import { judgesMentorsSeed } from "@/src/data/seeds/judgesMentors.seed";
import { partnersSeed } from "@/src/data/seeds/partners.seed";
import { sponsorsSeed } from "@/src/data/seeds/sponsors.seed";
import { timelineSeed } from "@/src/data/seeds/timeline.seed";
import "@/src/css/trangChu.css";
import "@/src/css/animations.css";

/**
 * Complete homepage view following the ordered editorial flow.
 */
export function TrangChu() {
  return (
    <>
      <HomepageMotion />
      <HeroBanner data={homeSeed.hero} />
      <MissionOverview />
      <ProgramTrailer {...programTrailerSeed} />
      <Timeline data={timelineSeed} />
      <JudgesMentors data={judgesMentorsSeed} />
      <Sponsors data={sponsorsSeed} />
      <MediaPatronageSection
        heading={partnersSeed.mediaPatronsHeading}
        patrons={partnersSeed.mediaPatrons}
      />
      <NewsLibraryLinks />
      <CallToAction data={ctaSeed} />
    </>
  );
}
