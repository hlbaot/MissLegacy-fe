import { Container } from "@/src/components/common";
import { Awards } from "@/src/components/home/awards";
import { CallToAction } from "@/src/components/home/callToAction";
import { Ecosystem } from "@/src/components/home/ecosystem";
import { FeaturedContestants } from "@/src/components/home/featuredContestants";
import { Gallery } from "@/src/components/home/gallery";
import { HeroBanner } from "@/src/components/home/heroBanner";
import { Introduction } from "@/src/components/home/introduction";
import { MediaPatronageSection } from "@/src/components/home/mediaPatronageSection";
import { Mission } from "@/src/components/home/mission";
import { NewsSection } from "@/src/components/home/newsSection";
import { RealityShow } from "@/src/components/home/realityShow";
import { Sponsors } from "@/src/components/home/sponsors";
import { Timeline } from "@/src/components/home/timeline";
import { VotingSection } from "@/src/components/home/votingSection";
import { awardsSeed } from "@/src/data/seeds/awards.seed";
import { contestantsSeed } from "@/src/data/seeds/contestants.seed";
import { ctaSeed } from "@/src/data/seeds/cta.seed";
import { gallerySeed } from "@/src/data/seeds/gallery.seed";
import { homeSeed } from "@/src/data/seeds/home.seed";
import { newsSeed } from "@/src/data/seeds/news.seed";
import { partnersSeed } from "@/src/data/seeds/partners.seed";
import { realityShowSeed } from "@/src/data/seeds/realityShow.seed";
import { sponsorsSeed } from "@/src/data/seeds/sponsors.seed";
import { timelineSeed } from "@/src/data/seeds/timeline.seed";
import { votingSeed } from "@/src/data/seeds/voting.seed";
import "@/src/css/trangChu.css";

/**
 * Complete homepage view composing Phase 03 through Phase 06 sections in wireframe order.
 */
export function TrangChu() {
  return (
    <>
      <HeroBanner data={homeSeed.hero} />
      <Introduction data={homeSeed.introduction} />
      <Mission data={homeSeed.mission} />
      <Ecosystem data={homeSeed.ecosystem} />
      <Timeline data={timelineSeed} />
      <Awards data={awardsSeed} />
      <FeaturedContestants
        data={contestantsSeed}
        votingStatus={votingSeed.status}
        votingUiReady={votingSeed.isUiReady}
      />
      <VotingSection data={votingSeed} />
      <RealityShow data={realityShowSeed} />

      <div className="ml-media-band">
        <Container size="default">
          <div className="ml-media-band__grid">
            <NewsSection data={newsSeed} />
            <Gallery data={gallerySeed} />
          </div>
        </Container>
      </div>

      <MediaPatronageSection
        heading={partnersSeed.mediaPatronsHeading}
        patrons={partnersSeed.mediaPatrons}
      />
      <Sponsors data={sponsorsSeed} />
      <CallToAction data={ctaSeed} />
    </>
  );
}
