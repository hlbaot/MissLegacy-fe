"use client";

import { Button, Container, SectionTitle } from "@/src/components/common";
import { useTimelineScroll } from "@/src/hooks/useTimelineScroll";
import type { TimelineData } from "@/src/types/timeline.type";
import "@/src/css/home/timeline.css";

interface TimelineProps {
  data: TimelineData;
  showJourneyCta?: boolean;
}

/**
 * Tentative competition schedule with two strictly independent mechanisms:
 * 1. One-time Scroll Reveal (`hasRevealed`) via IntersectionObserver.
 * 2. Real-time date status (`eventStatus`) in Asia/Ho_Chi_Minh timezone.
 */
export function Timeline({ data, showJourneyCta = true }: TimelineProps) {
  const {
    sectionRef,
    listRef,
    eventStatuses,
  } = useTimelineScroll(data.milestones);

  return (
    <section
      ref={sectionRef}
      id="lich-trinh"
      aria-labelledby="timeline-heading"
      className="ml-timeline"
    >
      <Container size="default" className="ml-timeline__layout">
        <div className="ml-timeline__intro">
          <SectionTitle
            id="timeline-heading"
            eyebrow={data.eyebrow}
            heading={data.heading}
            description={data.description}
            headingAs="h2"
            tone="on-light"
          />
          <div className="ml-timeline__ornament" aria-hidden="true">
            <svg className="ml-timeline__lotus" width="24" height="16" viewBox="0 0 24 16" fill="currentColor">
              <path d="M12 1C13.8 4.4 14.5 7.4 12 11C9.5 7.4 10.2 4.4 12 1ZM12 11C15 8.5 18 7.5 21 8.5C18.5 11.2 15.5 12.2 12 11ZM12 11C9 8.5 6 7.5 3 8.5C5.5 11.2 8.5 12.2 12 11Z" />
            </svg>
          </div>
          <p className="ml-timeline__notice" role="note">
            {data.tentativeNote}
          </p>
        </div>

        <div className="ml-timeline__schedule">
          <div className="ml-timeline__track-wrap">
            <div className="ml-timeline__rail" aria-hidden="true">
              <span className="ml-timeline__line" />
              <span className="ml-timeline__rail-tip" />
            </div>

            <ol ref={listRef} className="ml-timeline__list" role="list">
              {data.milestones.map((milestone, index) => {
                const eventStatus = eventStatuses[index] ?? "upcoming";

                return (
                  <li
                    key={milestone.id}
                    className="ml-timeline__item"
                    data-phase={milestone.phase}
                    data-phase-start={
                      data.milestones[index - 1]?.phase !== milestone.phase
                    }
                    data-event-status={eventStatus}
                    aria-current={eventStatus === "ongoing" ? "step" : undefined}
                  >
                    <span className="ml-timeline__dot" aria-hidden="true" />
                    <span className="ml-timeline__connector" aria-hidden="true" />
                    <article className="ml-timeline__card">
                      <time className="ml-timeline__date">
                        {milestone.dateLabel}
                      </time>
                      {milestone.isTentative ? (
                        <span className="ml-timeline__badge">
                          {data.tentativeBadge}
                        </span>
                      ) : null}
                      <h3 className="ml-timeline__title">{milestone.title}</h3>
                    </article>
                  </li>
                );
              })}
            </ol>
          </div>

          {showJourneyCta ? (
            <div className="ml-timeline__footer">
              <Button
                size="md"
                tone="on-light"
                href="/hanh-trinh"
                className="ml-timeline__cta"
                rightIcon={<span aria-hidden="true">→</span>}
              >
                Xem chi tiết Hành trình Miss Legacy
              </Button>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
