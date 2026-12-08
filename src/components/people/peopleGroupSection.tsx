import { Container, PersonCard, SectionTitle } from "@/src/components/common";
import type { PeopleGroupSeed } from "@/src/types/person.type";
import "@/src/css/people/people.css";

interface PeopleGroupSectionProps {
  data: PeopleGroupSeed;
  id: string;
  layout?: "standard" | "five" | "leadership-split";
  surface?: "forest" | "olive";
}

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

  const leadMembers =
    layout === "leadership-split" ? sortedMembers.slice(0, 3) : [];
  const restMembers =
    layout === "leadership-split" ? sortedMembers.slice(3) : sortedMembers;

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

        {leadMembers.length > 0 ? (
          <div className="ml-people-grid ml-people-grid--lead">
            {leadMembers.map((member) => (
              <PersonCard
                key={member.id}
                image={member.image}
                imageAlt={member.imageAlt}
                name={member.name}
                role={member.role}
                title={member.title}
                description={member.description}
              />
            ))}
          </div>
        ) : null}

        <div
          className={`ml-people-grid ${
            layout === "five"
              ? "ml-people-grid--five"
              : "ml-people-grid--standard"
          }`}
        >
          {restMembers.map((member) => (
            <PersonCard
              key={member.id}
              image={member.image}
              imageAlt={member.imageAlt}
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
