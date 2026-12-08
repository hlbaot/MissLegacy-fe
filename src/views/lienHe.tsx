import { Container, PageHero } from "@/src/components/common";
import { layoutSeed } from "@/src/data/seeds/layout.seed";
import { lienHeSeed } from "@/src/data/seeds/pages.seed";
import "@/src/css/pages.css";

/**
 * Contact view presenting QTM's verified address, hotline, and email from the official PDF.
 */
export function LienHe() {
  const { contact } = layoutSeed.footer;

  return (
    <>
      <PageHero data={lienHeSeed.hero} />

      <section
        aria-labelledby="contact-info-heading"
        className="ml-page-section ml-page-section--ivory"
      >
        <Container size="default">
          <div className="ml-contact-grid">
            <article className="ml-contact-card">
              <h2 id="contact-info-heading" className="ml-contact-card__title">
                Thông tin đơn vị tổ chức
              </h2>
              <ul className="ml-contact-card__list">
                <li>
                  <strong>Đơn vị:</strong> {contact.organization}
                </li>
                <li>
                  <strong>Địa chỉ:</strong> {contact.address}
                </li>
                <li>
                  <strong>Hotline:</strong>{" "}
                  <a
                    href={contact.hotlineHref}
                    className="ml-contact-card__link"
                  >
                    {contact.hotlineDisplay}
                  </a>
                </li>
                <li>
                  <strong>Email:</strong>{" "}
                  <a
                    href={contact.emailHref}
                    className="ml-contact-card__link"
                  >
                    {contact.email}
                  </a>
                </li>
              </ul>
            </article>

            <article className="ml-contact-card">
              <h2 className="ml-contact-card__title">Kênh tiếp nhận thông tin</h2>
              <p className="ml-policy-card__desc">
                {lienHeSeed.officeHoursNote}
              </p>
              <p className="ml-policy-card__desc">
                {lienHeSeed.channelNotice}
              </p>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
