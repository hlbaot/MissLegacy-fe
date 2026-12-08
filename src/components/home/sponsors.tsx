import Image from "next/image";
import { Container, SectionTitle } from "@/src/components/common";
import type { SponsorsSectionData } from "@/src/types/sponsor.type";
import "@/src/css/home/sponsors.css";

interface SponsorsProps {
  data: SponsorsSectionData;
}

/**
 * Tier-grouped organizer, partner, and sponsor showcase preserving real benefit distinctions.
 */
export function Sponsors({ data }: SponsorsProps) {
  const sortedGroups = data.groups.map((group) => ({
    ...group,
    items: [...group.items]
      .filter((item) => item.status === "confirmed")
      .sort((a, b) => a.order - b.order),
  }));

  return (
    <section
      id="doi-tac-nha-tai-tro"
      aria-labelledby="sponsors-heading"
      className="ml-sponsors"
    >
      <Container size="default">
        <div className="ml-sponsors__header">
          <SectionTitle
            id="sponsors-heading"
            eyebrow={data.eyebrow}
            heading={data.heading}
            description={data.description}
            align="center"
            headingAs="h2"
            tone="on-light"
          />
        </div>

        <div className="ml-sponsors__groups">
          {sortedGroups.map((group) => (
            <div
              key={group.id}
              className={`ml-sponsors__group ${
                group.displayTier === "primary"
                  ? "ml-sponsors__group--primary"
                  : ""
              }`}
            >
              <div className="ml-sponsors__group-header">
                <h3 className="ml-sponsors__group-title">
                  {group.groupTitle}
                </h3>
                <p className="ml-sponsors__group-desc">
                  {group.groupDescription}
                </p>
              </div>

              {group.items.length > 0 ? (
                <div
                  className={`ml-sponsors__list ${
                    group.displayTier === "secondary"
                      ? "ml-sponsors__list--secondary"
                      : ""
                  }`}
                >
                  {group.items.map((sponsor) => (
                    <article key={sponsor.id} className="ml-sponsor-card">
                      <div className="ml-sponsor-card__logo-frame">
                        {sponsor.logoUrl ? (
                          <Image
                            src={sponsor.logoUrl}
                            alt={sponsor.logoAlt}
                            width={240}
                            height={96}
                            className="ml-sponsor-card__logo-img"
                          />
                        ) : (
                          <span className="ml-sponsor-card__logo-text">
                            {sponsor.name}
                          </span>
                        )}
                      </div>

                      <h4 className="ml-sponsor-card__name">{sponsor.name}</h4>
                      <p className="ml-sponsor-card__role">{sponsor.role}</p>

                      {sponsor.tier ? (
                        <span className="ml-sponsor-card__tier">
                          {sponsor.tier}
                        </span>
                      ) : null}

                      {sponsor.href ? (
                        <a
                          href={sponsor.href}
                          className="ml-sponsor-card__link"
                        >
                          Liên hệ đơn vị
                        </a>
                      ) : null}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="ml-sponsors__pending">{data.pendingNotice}</p>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
