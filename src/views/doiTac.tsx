import { Container, PageHero } from "@/src/components/common";
import { Sponsors } from "@/src/components/home/sponsors";
import { layoutSeed } from "@/src/data/seeds/layout.seed";
import { doiTacSeed } from "@/src/data/seeds/pages.seed";
import { sponsorsSeed } from "@/src/data/seeds/sponsors.seed";
import "@/src/css/pages.css";

/**
 * Partners & sponsors view preserving tiered benefits and official organizer contact.
 */
export function DoiTac() {
  const { contact } = layoutSeed.footer;

  return (
    <>
      <PageHero data={doiTacSeed.hero} />
      <Sponsors data={sponsorsSeed} />

      <section
        aria-labelledby="partnership-contact-heading"
        className="ml-page-section ml-page-section--ivory"
      >
        <Container size="default">
          <div className="ml-contact-card">
            <h2
              id="partnership-contact-heading"
              className="ml-contact-card__title"
            >
              {doiTacSeed.partnershipNoteTitle}
            </h2>
            <p className="ml-policy-card__desc">
              {doiTacSeed.partnershipNoteDescription}
            </p>
            <ul className="ml-contact-card__list">
              <li>Đơn vị tiếp nhận: {contact.organization}</li>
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
        </Container>
      </section>
    </>
  );
}
