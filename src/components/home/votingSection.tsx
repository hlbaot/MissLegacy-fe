import { Button, Container, SectionTitle } from "@/src/components/common";
import type { VotingSectionData } from "@/src/types/voting.type";
import "@/src/css/home/votingSection.css";

interface VotingSectionProps {
  data: VotingSectionData;
}

/**
 * Free audience voting section with program-phase status gating and no public leaderboard.
 */
export function VotingSection({ data }: VotingSectionProps) {
  const canNavigate =
    data.status === "open" && data.isUiReady && Boolean(data.ctaHref);

  return (
    <section
      id="binh-chon"
      aria-labelledby="voting-heading"
      className="ml-voting"
    >
      <Container size="default">
        <div className="ml-voting__panel">
          <div className="ml-voting__content">
            <div className="ml-voting__badges">
              <span
                className={`ml-voting__status-badge ml-voting__status-badge--${data.status}`}
              >
                {data.statusLabels[data.status]}
              </span>
              <span className="ml-voting__free-badge">
                {data.freeVotingLabel}
              </span>
            </div>

            <SectionTitle
              id="voting-heading"
              eyebrow={data.eyebrow}
              heading={data.heading}
              description={data.description}
              align="left"
              headingAs="h2"
              tone="on-dark"
            />

            <p className="ml-voting__note">{data.noPublicRankingNote}</p>

            <Button
              variant="primary"
              size="md"
              tone="on-dark"
              href={canNavigate && data.ctaHref ? data.ctaHref : undefined}
              disabled={!canNavigate}
              title={
                canNavigate
                  ? undefined
                  : data.statusLabels[data.status]
              }
            >
              {data.ctaLabel}
            </Button>
          </div>

          <div className="ml-voting__meta-grid">
            {data.metaItems.map((item) => (
              <div key={item.id} className="ml-voting__meta-card">
                <span className="ml-voting__meta-label">{item.label}</span>
                <span className="ml-voting__meta-value">
                  {item.value ?? item.fallbackText}
                </span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
