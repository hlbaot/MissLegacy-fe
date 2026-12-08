import { Container, SectionTitle } from "@/src/components/common";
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
 * Three-column contestant showcase; returns null if no contestants and preview mode is disabled.
 */
export function FeaturedContestants({
  data,
  votingStatus,
  votingUiReady,
}: FeaturedContestantsProps) {
  const visibleContestants = data.isPreviewMode
    ? data.contestants
    : data.contestants.filter((item) => !item.isPreviewPlaceholder);

  if (visibleContestants.length === 0) {
    return null;
  }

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

        {data.isPreviewMode ? (
          <p className="ml-featured-contestants__preview-banner" role="note">
            {data.previewNotice}
          </p>
        ) : null}

        <div className="ml-featured-contestants__grid">
          {visibleContestants.map((contestant) => (
            <ContestantCard
              key={contestant.id}
              contestant={contestant}
              votingStatus={votingStatus}
              votingUiReady={votingUiReady}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
