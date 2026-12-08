import { Container, SectionTitle } from "@/src/components/common";
import type { EcosystemData } from "@/src/types/home.type";
import "@/src/css/home/ecosystem.css";

interface EcosystemProps {
  data: EcosystemData;
}

/**
 * Ecosystem overview clearly distinguishing the two primary components from supporting training/community activities.
 */
export function Ecosystem({ data }: EcosystemProps) {
  return (
    <section
      id="he-sinh-thai"
      aria-labelledby="ecosystem-heading"
      className="ml-ecosystem"
    >
      <Container size="default">
        <div className="ml-ecosystem__header">
          <SectionTitle
            id="ecosystem-heading"
            eyebrow={data.eyebrow}
            heading={data.heading}
            description={data.description}
            align="center"
            headingAs="h2"
            tone="on-light"
          />
        </div>

        <p className="ml-ecosystem__group-label">{data.mainComponentsTitle}</p>
        <div className="ml-ecosystem__main-grid">
          {data.mainComponents.map((component) => (
            <article key={component.id} className="ml-ecosystem__main-card">
              <span className="ml-ecosystem__main-badge">{component.badge}</span>
              <h3 className="ml-ecosystem__main-title">{component.title}</h3>
              <p className="ml-ecosystem__main-subtitle">{component.subtitle}</p>
              <p className="ml-ecosystem__main-description">
                {component.description}
              </p>
            </article>
          ))}
        </div>

        <div className="ml-ecosystem__activities-panel">
          <div className="ml-ecosystem__activities-header">
            <h3 className="ml-ecosystem__activities-title">
              {data.activitiesTitle}
            </h3>
            <p className="ml-ecosystem__activities-note">
              {data.activitiesNote}
            </p>
          </div>

          <div className="ml-ecosystem__activities-grid">
            {data.activities.map((activity) => (
              <article key={activity.id} className="ml-ecosystem__activity-card">
                <h4 className="ml-ecosystem__activity-title">
                  {activity.title}
                </h4>
                <p className="ml-ecosystem__activity-description">
                  {activity.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
