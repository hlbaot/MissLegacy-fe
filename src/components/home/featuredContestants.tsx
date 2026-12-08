import { Button, Container, SectionTitle } from "@/src/components/common";
import { ContestantCard } from "@/src/components/common/contestantCard";
import type { FeaturedContestantsData } from "@/src/types/contestant.type";
import type { VotingStatus } from "@/src/types/voting.type";
import "@/src/css/home/featuredContestants.css";

interface FeaturedContestantsProps {
  data: FeaturedContestantsData;
  votingStatus: VotingStatus;
  votingUiReady: boolean;
}

/**
 * Homepage contestant showcase preserving wireframe position with an honest empty state until BTC announces contestants.
 */
export function FeaturedContestants({
  data,
  votingStatus,
  votingUiReady,
}: FeaturedContestantsProps) {
  const confirmedContestants = data.contestants.filter(
    (item) => !item.isPreviewPlaceholder
  );

  return (
    <section
      id="thi-sinh-tieu-bieu"
      aria-labelledby="contestants-heading"
      className="ml-featured-contestants"
    >
      <Container size="default">
        <div className="ml-featured-contestants__header">
          <SectionTitle
            id="contestants-heading"
            eyebrow={data.eyebrow}
            heading={data.heading}
            description={data.description}
            align="center"
            headingAs="h2"
            tone="on-light"
          />
        </div>

        {confirmedContestants.length > 0 ? (
          <div className="ml-featured-contestants__grid">
            {confirmedContestants.map((contestant) => (
              <ContestantCard
                key={contestant.id}
                contestant={contestant}
                votingStatus={votingStatus}
                votingUiReady={votingUiReady}
              />
            ))}
          </div>
        ) : (
          <div className="ml-featured-contestants__empty" role="status">
            <p className="ml-featured-contestants__empty-text">
              {data.previewNotice}
            </p>
            <Button variant="secondary" size="sm" tone="on-light" href="/thi-sinh">
              Xem trang Thí sinh
            </Button>
          </div>
        )}
      </Container>
    </section>
  );
}
