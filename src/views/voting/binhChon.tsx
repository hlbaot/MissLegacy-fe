import { Container, PageHero } from "@/src/components/common";
import { VotingFlowClient } from "@/src/components/voting/votingFlowClient";
import { contestantsSeed } from "@/src/data/seeds/contestants.seed";
import { thiSinhSeed } from "@/src/data/seeds/pages.seed";
import { votingSystemSeed } from "@/src/data/seeds/voting.seed";
import "@/src/css/pages.css";
import "@/src/css/portal/portal.css";
import "@/src/css/voting/voting.css";

/**
 * Voting system UI view implementing the 5-step preview flow without real voting or public rankings.
 */
export function BinhChon() {
  return (
    <>
      <PageHero
        data={{
          eyebrow: "Bình chọn khán giả",
          title: "Cổng Bình chọn Miễn phí",
          description:
            "Tìm kiếm thí sinh, xem hồ sơ, xác thực theo quy chế và bình chọn miễn phí khi đợt bình chọn chính thức mở.",
        }}
      />

      <section aria-label="Luồng bình chọn" className="ml-voting-page">
        <Container size="default">
          <VotingFlowClient
            config={votingSystemSeed}
            contestants={contestantsSeed.contestants}
            roundOptions={thiSinhSeed.roundOptions}
          />
        </Container>
      </section>
    </>
  );
}
