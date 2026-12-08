import { PageHero } from "@/src/components/common";
import { CallToAction } from "@/src/components/home/callToAction";
import { Ecosystem } from "@/src/components/home/ecosystem";
import { Introduction } from "@/src/components/home/introduction";
import { Mission } from "@/src/components/home/mission";
import { ctaSeed } from "@/src/data/seeds/cta.seed";
import { homeSeed } from "@/src/data/seeds/home.seed";
import { gioiThieuSeed } from "@/src/data/seeds/pages.seed";

/**
 * About Miss Legacy view covering positioning, five strategic pillars, and ecosystem.
 */
export function GioiThieu() {
  return (
    <>
      <PageHero data={gioiThieuSeed.hero} />
      <Introduction data={homeSeed.introduction} />
      <Mission data={homeSeed.mission} />
      <Ecosystem data={homeSeed.ecosystem} />
      <CallToAction data={ctaSeed} />
    </>
  );
}
