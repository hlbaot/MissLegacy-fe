import { Container, PageHero, SectionTitle } from "@/src/components/common";
import { MediaPatronageSection } from "@/src/components/home/mediaPatronageSection";
import { Sponsors } from "@/src/components/home/sponsors";
import { layoutSeed } from "@/src/data/seeds/layout.seed";
import { doiTacSeed } from "@/src/data/seeds/pages.seed";
import { partnersSeed } from "@/src/data/seeds/partners.seed";
import { broadcastChannelsSeed } from "@/src/data/seeds/realityShow.seed";
import { sponsorsSeed } from "@/src/data/seeds/sponsors.seed";
import "@/src/css/pages.css";

/**
 * Partners & sponsors view separating Organizer (QTM), Media Patrons (Page 32),
 * Broadcast Channels (Page 22), and Pending Sponsors without conflating roles.
 */
export function DoiTac() {
  const { contact } = layoutSeed.footer;
  const { qtmProfile } = partnersSeed;

  return (
    <>
      <PageHero data={doiTacSeed.hero} />
      <MediaPatronageSection
        heading={partnersSeed.mediaPatronsHeading}
        patrons={partnersSeed.mediaPatrons}
      />
      <Sponsors data={sponsorsSeed} />

      <section
        aria-labelledby="partner-channels-heading"
        className="ml-page-section ml-page-section--ivory"
      >
        <Container size="default">
          <SectionTitle
            id="partner-channels-heading"
            eyebrow="Hệ thống kênh đồng hành (Trang 22)"
            heading="Các kênh truyền thông và phát sóng"
            align="left"
            headingAs="h2"
            tone="on-light"
          />
          <ul className="ml-channels-grid">
            {broadcastChannelsSeed.map((ch) => (
              <li key={ch.id} className="ml-channel-item">
                {ch.name}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        aria-labelledby="qtm-profile-heading"
        className="ml-page-section ml-page-section--white"
      >
        <Container size="default">
          <div className="ml-editorial-split">
            <div className="ml-editorial-stack">
              <SectionTitle
                id="qtm-profile-heading"
                eyebrow={qtmProfile.membership}
                heading={`Về ${qtmProfile.name}`}
                align="left"
                headingAs="h2"
                tone="on-light"
              />
              {qtmProfile.paragraphs.map((paragraph) => (
                <p key={paragraph} className="ml-policy-card__desc">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="ml-contact-card">
              <h3 className="ml-contact-card__title">
                {doiTacSeed.partnershipNoteTitle}
              </h3>
              <p className="ml-policy-card__desc">
                {doiTacSeed.partnershipNoteDescription}
              </p>
              <ul className="ml-contact-card__list">
                <li>Đơn vị tiếp nhận: {contact.organization}</li>
                <li>Địa chỉ: {contact.address}</li>
                <li>
                  Hotline:{" "}
                  <a
                    href={contact.hotlineHref}
                    className="ml-contact-card__link"
                  >
                    {contact.hotlineDisplay}
                  </a>
                </li>
                <li>
                  Email:{" "}
                  <a href={contact.emailHref} className="ml-contact-card__link">
                    {contact.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
