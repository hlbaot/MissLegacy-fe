import {
  Container,
  PersonCard,
  SectionTitle,
} from "@/src/components/common";
import type { DirectorRecord } from "@/src/types/person.type";
import "@/src/css/people/people.css";

interface DirectorSectionProps {
  director: DirectorRecord;
}

/**
 * Editorial two-column profile for Chief Director Hồng Ngân matching Proposal PDF Page 20.
 */
export function DirectorSection({ director }: DirectorSectionProps) {
  return (
    <section
      id="tong-dao-dien"
      aria-labelledby="director-heading"
      className="ml-director-section"
    >
      <Container size="default">
        <div className="ml-director-grid">
          <div className="ml-director-content">
            <SectionTitle
              id="director-heading"
              eyebrow={director.role}
              heading={`${director.role} ${director.name}`}
              description={director.description}
              align="left"
              headingAs="h2"
              tone="on-dark"
            />

            <div>
              <h3 className="ml-director-subheading">Dấu ấn Nghề nghiệp</h3>
              <ul className="ml-director-list">
                {director.careerHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="ml-director-subheading">Dự án tiêu biểu</h3>
              <div className="ml-director-projects">
                <div>
                  <p className="ml-director-projects__label">
                    Phim &amp; Chương trình truyền hình
                  </p>
                  <ul className="ml-director-list">
                    {director.filmAndTvProjects.map((project) => (
                      <li key={project}>{project}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="ml-director-projects__label">
                    Game Show &amp; Reality Show
                  </p>
                  <ul className="ml-director-list">
                    {director.gameAndRealityProjects.map((project) => (
                      <li key={project}>{project}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="ml-director-portrait">
            <PersonCard
              image={director.image}
              imageAlt={director.imageAlt}
              name={director.name}
              role={director.role}
              title={director.title}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
