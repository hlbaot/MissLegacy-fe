import Image from "next/image";
import Link from "next/link";
import { Container } from "@/src/components/common";
import type { BrandLogoConfig, FooterConfig } from "@/src/types/layout.type";
import "@/src/css/footer.css";

interface FooterProps {
  config: FooterConfig;
  logo: BrandLogoConfig;
}

/**
 * Global site footer with brand identity, sitemap links, contest status, and verified contact info.
 */
export function Footer({ config, logo }: FooterProps) {
  return (
    <footer className="ml-footer">
      <Container size="large">
        <div className="ml-footer__grid">
          <div className="ml-footer__brand">
            <div className="ml-footer__brand-header">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="ml-footer__logo-img"
              />
              <span className="ml-footer__brand-title">Miss Legacy</span>
            </div>
            <p className="ml-footer__brand-message">{config.brandMessage}</p>
          </div>

          <nav aria-label={config.websiteLinksTitle}>
            <h2 className="ml-footer__heading">{config.websiteLinksTitle}</h2>
            <ul className="ml-footer__list">
              {config.websiteLinks.map((item) => (
                <li key={item.id}>
                  {item.isAvailable && item.href ? (
                    <Link href={item.href} className="ml-footer__link">
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      className="ml-footer__link-disabled"
                      aria-disabled="true"
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="ml-footer__heading">{config.contestInfoTitle}</h2>
            {config.contestInfoItems.map((item) => (
              <div key={item.id} className="ml-footer__info-item">
                <span className="ml-footer__info-label">{item.label}</span>
                <span className="ml-footer__info-value">{item.value}</span>
              </div>
            ))}
          </div>

          <div>
            <h2 className="ml-footer__heading">{config.contactTitle}</h2>
            <ul className="ml-footer__contact-list">
              <li className="ml-footer__contact-org">
                {config.contact.organization}
              </li>
              <li>{config.contact.address}</li>
              <li>
                Hotline:{" "}
                <a
                  href={config.contact.hotlineHref}
                  className="ml-footer__contact-link"
                >
                  {config.contact.hotlineDisplay}
                </a>
              </li>
              <li>
                Email:{" "}
                <a
                  href={config.contact.emailHref}
                  className="ml-footer__contact-link"
                >
                  {config.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="ml-footer__bottom">
          <p className="ml-footer__copyright">{config.copyrightText}</p>
        </div>
      </Container>
    </footer>
  );
}
