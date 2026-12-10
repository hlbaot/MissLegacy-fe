import Image from "next/image";
import Link from "next/link";
import { Container } from "@/src/components/common";
import type { SponsorsSectionData } from "@/src/types/sponsor.type";
import "@/src/css/home/sponsors.css";

interface SponsorsProps {
  data: SponsorsSectionData;
}

/**
 * Tier-grouped organizer, partner, and sponsor showcase in Heritage Editorial style.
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
        <header className="ml-sponsors__header">
          <div className="ml-sponsors__eyebrow-wrap">
            <span
              className="ml-sponsors__eyebrow-line ml-sponsors__eyebrow-line--left"
              aria-hidden="true"
            />
            <p className="ml-sponsors__eyebrow">{data.eyebrow}</p>
            <span
              className="ml-sponsors__eyebrow-line ml-sponsors__eyebrow-line--right"
              aria-hidden="true"
            />
          </div>

          <h2 id="sponsors-heading" className="ml-sponsors__heading">
            {data.heading}
          </h2>

          <div className="ml-sponsors__divider" aria-hidden="true">
            <span className="ml-sponsors__divider-line ml-sponsors__divider-line--left" />
            <svg
              className="ml-sponsors__divider-lotus"
              width="28"
              height="18"
              viewBox="0 0 36 22"
              fill="none"
            >
              <path
                d="M18 2.2C20.2 6.2 20.8 10.2 18 14.5C15.2 10.2 15.8 6.2 18 2.2Z"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <path
                d="M18 14.5C21.2 10.5 24.4 8.2 27.6 7.8C26.4 11.8 23.4 14.8 18 15.6"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18 14.5C14.8 10.5 11.6 8.2 8.4 7.8C9.6 11.8 12.6 14.8 18 15.6"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18 15.6C22.4 14.4 26.8 14 31.2 14.8C27.8 17.8 23.2 18.8 18 17.6"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.9"
              />
              <path
                d="M18 15.6C13.6 14.4 9.2 14 4.8 14.8C8.2 17.8 12.8 18.8 18 17.6"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.9"
              />
            </svg>
            <span className="ml-sponsors__divider-line ml-sponsors__divider-line--right" />
          </div>

          <p className="ml-sponsors__description">{data.description}</p>
        </header>

        <div className="ml-sponsors__groups">
          {sortedGroups.map((group) => (
            <div
              key={group.id}
              className={`ml-sponsors__group ${
                group.displayTier === "primary"
                  ? "ml-sponsors__group--primary"
                  : "ml-sponsors__group--secondary"
              }`}
            >
              <div className="ml-sponsors__group-header">
                <h3 className="ml-sponsors__group-title">{group.groupTitle}</h3>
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

                      <div className="ml-sponsor-card__body">
                        <div className="ml-sponsor-card__meta">
                          <h4 className="ml-sponsor-card__name">
                            {sponsor.name}
                          </h4>
                          <p className="ml-sponsor-card__role">
                            {sponsor.role}
                          </p>
                          {sponsor.tier ? (
                            <span className="ml-sponsor-card__tier">
                              {sponsor.tier}
                            </span>
                          ) : null}
                        </div>

                        {sponsor.href ? (
                          <Link
                            href={sponsor.href}
                            className="ml-sponsor-card__link"
                          >
                            <span>Liên hệ đơn vị</span>
                            <span
                              className="ml-sponsor-card__link-arrow"
                              aria-hidden="true"
                            >
                              →
                            </span>
                          </Link>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="ml-sponsors__pending-wrap">
                  <svg
                    className="ml-sponsors__pending-icon"
                    width="28"
                    height="20"
                    viewBox="0 0 36 22"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M18 2.2C20.2 6.2 20.8 10.2 18 14.5C15.2 10.2 15.8 6.2 18 2.2Z"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18 14.5C21.2 10.5 24.4 8.2 27.6 7.8C26.4 11.8 23.4 14.8 18 15.6"
                      stroke="currentColor"
                      strokeWidth="1.15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18 14.5C14.8 10.5 11.6 8.2 8.4 7.8C9.6 11.8 12.6 14.8 18 15.6"
                      stroke="currentColor"
                      strokeWidth="1.15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <p className="ml-sponsors__pending">{data.pendingNotice}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
