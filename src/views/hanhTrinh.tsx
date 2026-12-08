import { Container, PageHero } from "@/src/components/common";
import { Gallery } from "@/src/components/home/gallery";
import { RealityShow } from "@/src/components/home/realityShow";
import { Timeline } from "@/src/components/home/timeline";
import { gallerySeed } from "@/src/data/seeds/gallery.seed";
import { hanhTrinhSeed } from "@/src/data/seeds/pages.seed";
import { realityShowSeed } from "@/src/data/seeds/realityShow.seed";
import { timelineSeed } from "@/src/data/seeds/timeline.seed";
import "@/src/css/pages.css";

/**
 * Miss Legacy journey view combining tentative timeline, 5 reality show episodes, and gallery.
 */
export function HanhTrinh() {
  return (
    <>
      <PageHero data={hanhTrinhSeed.hero} />
      <Timeline data={timelineSeed} />
      <RealityShow data={realityShowSeed} />
      <div className="ml-page-section ml-page-section--ivory">
        <Container size="default">
          <Gallery data={gallerySeed} />
        </Container>
      </div>
    </>
  );
}
