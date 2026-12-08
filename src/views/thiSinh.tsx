import { Container, PageHero } from "@/src/components/common";
import { ThiSinhDirectory } from "@/src/components/contestants/thiSinhDirectory";
import { contestantsSeed } from "@/src/data/seeds/contestants.seed";
import { thiSinhSeed } from "@/src/data/seeds/pages.seed";
import { votingSeed } from "@/src/data/seeds/voting.seed";
import "@/src/css/pages.css";

/**
 * Contestants directory view with search and round filtering.
 */
export function ThiSinh() {
  return (
    <>
      <PageHero data={thiSinhSeed.hero} />

      <section
        aria-label="Danh sách thí sinh"
        className="ml-page-section ml-page-section--ivory"
      >
        <Container size="default">
          <ThiSinhDirectory
            pageData={thiSinhSeed}
            contestants={contestantsSeed.contestants}
            votingStatus={votingSeed.status}
            votingUiReady={votingSeed.isUiReady}
          />
        </Container>
      </section>
    </>
  );
}
