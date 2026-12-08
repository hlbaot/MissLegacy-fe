import { Button, Container, SectionTitle } from "@/src/components/common";
import type { TimelineData } from "@/src/types/timeline.type";
import "@/src/css/home/timeline.css";

interface TimelineProps {
  data: TimelineData;
}

/**
 * Tentative competition schedule rendered as an alternating desktop timeline and vertical mobile list.
 */
export function Timeline({ data }: TimelineProps) {
  return (
    <section
      id="lich-trinh"
      aria-labelledby="timeline-heading"
      className="ml-timeline"
    >
      <Container size="default">
        <div className="ml-timeline__header">
          <SectionTitle
            id="timeline-heading"
            eyebrow={data.eyebrow}
            heading={data.heading}
            description={data.description}
            align="center"
            headingAs="h2"
            tone="on-light"
          />
        </div>

        <p className="ml-timeline__notice" role="note">
          {data.tentativeNote}
        </p>

        <ol className="ml-timeline__list">
          {data.milestones.map((milestone) => (
            <li key={milestone.id} className="ml-timeline__item">
              <article className="ml-timeline__card">
                <div className="ml-timeline__meta">
                  <time className="ml-timeline__date">
                    {milestone.dateLabel}
                  </time>
                  {milestone.isTentative ? (
                    <span className="ml-timeline__badge">
                      {data.tentativeBadge}
                    </span>
                  ) : null}
                </div>
                <h3 className="ml-timeline__title">{milestone.title}</h3>
              </article>
            </li>
          ))}
        </ol>

        <div className="ml-timeline__footer">
          <Button variant="secondary" size="md" tone="on-light" href="/hanh-trinh">
            Xem chi tiết Hành trình Miss Legacy
          </Button>
        </div>
      </Container>
    </section>
  );
}
