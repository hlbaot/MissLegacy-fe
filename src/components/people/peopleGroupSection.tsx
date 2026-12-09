import { Container, PersonCard, SectionTitle } from "@/src/components/common";
import type { PeopleGroupSeed } from "@/src/types/person.type";
import "@/src/css/people/people.css";

interface PeopleGroupSectionProps {
  data: PeopleGroupSeed;
  id: string;
  layout?: "standard" | "five" | "leadership-split";
  surface?: "forest" | "olive";
}

const imageSizes = {
  standard: "(min-width: 1440px) 320px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 540px) 50vw, 100vw",
  five: "(min-width: 1440px) 250px, (min-width: 1280px) 20vw, (min-width: 768px) 33vw, (min-width: 540px) 50vw, 100vw",
};

/**
 * Editorial people directory section for Organizers, Advisors, Main/Guest Mentors, and Judges.
 */
export function PeopleGroupSection({
  data,
  id,
  layout = "standard",
  surface = "forest",
}: PeopleGroupSectionProps) {
  const sortedMembers = [...data.members].sort(
    (a, b) => a.displayOrder - b.displayOrder
  );

  const sizes = layout === "five" ? imageSizes.five : imageSizes.standard;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`ml-people-section ${
        surface === "olive" ? "ml-people-section--olive" : ""
      }`}
    >
      <Container size="large">
        <div className="ml-people-section__header">
          <SectionTitle
            id={`${id}-heading`}
            eyebrow={`Proposal Trang ${data.sourcePage}`}
            heading={data.heading}
            description={data.intro}
            align="center"
            headingAs="h2"
            tone="on-dark"
          />
        </div>

        {data.publicationStatus === "proposal_pending_confirmation" ? (
          <p className="ml-people-section__status-note" role="note">
            Danh sách theo tài liệu Proposal (Trang {data.sourcePage}) — trạng
            thái dự kiến, cập nhật theo xác nhận chính thức của Ban Tổ Chức.
          </p>
        ) : null}

        <div className={`ml-people-grid ml-people-grid--${layout}`}>
          {sortedMembers.map((member) => (
            <PersonCard
              key={member.id}
              image={member.image}
              imageAlt={member.imageAlt}
              imageFit={member.imageFit}
              imagePosition={member.imagePosition}
              imageSizes={sizes}
              name={member.name}
              role={member.role}
              title={member.title}
              description={member.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
