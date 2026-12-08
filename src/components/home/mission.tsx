import { Container, SectionTitle } from "@/src/components/common";
import type { MissionData, PillarIconName } from "@/src/types/home.type";
import "@/src/css/home/mission.css";

interface MissionProps {
  data: MissionData;
}

function PillarIcon({ icon }: { icon: PillarIconName }) {
  switch (icon) {
    case "heritage":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3L15.5 8.5L21 9.5L17 14L18 20L12 17L6 20L7 14L3 9.5L8.5 8.5L12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "academy":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3 9L12 4L21 9L12 14L3 9Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M7 11.5V16.5C7 18.2 9.2 19.5 12 19.5C14.8 19.5 17 18.2 17 16.5V11.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "contemporary":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M8 15L11 11.5L13.5 14L16 10.5L18 15"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "global":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M3.5 12H20.5M12 3C14.5 5.6 15.8 8.7 15.8 12C15.8 15.3 14.5 18.4 12 21C9.5 18.4 8.2 15.3 8.2 12C8.2 8.7 9.5 5.6 12 3Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "sustainability":
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 20V11M12 11C12 7.5 14.8 5 18.5 5C18.5 8.7 16 11 12 11ZM12 13C12 9.5 9.2 7 5.5 7C5.5 10.7 8 13 12 13Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/**
 * Five strategic pillars section highlighting Miss Legacy's mission and core values.
 */
export function Mission({ data }: MissionProps) {
  return (
    <section
      id="su-menh"
      aria-labelledby="mission-heading"
      className="ml-mission"
    >
      <Container size="default">
        <div className="ml-mission__header">
          <SectionTitle
            id="mission-heading"
            eyebrow={data.eyebrow}
            heading={data.heading}
            description={data.description}
            align="center"
            headingAs="h2"
            tone="on-dark"
          />
        </div>

        <div className="ml-mission__grid">
          {data.pillars.map((pillar, index) => (
            <article
              key={pillar.id}
              className={`ml-mission__card ${
                index >= 3 ? "ml-mission__card--wide" : ""
              }`}
            >
              <div className="ml-mission__card-top">
                <span className="ml-mission__icon">
                  <PillarIcon icon={pillar.icon} />
                </span>
                <span className="ml-mission__order">{pillar.order}</span>
              </div>
              <h3 className="ml-mission__title">{pillar.title}</h3>
              <p className="ml-mission__description">{pillar.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
