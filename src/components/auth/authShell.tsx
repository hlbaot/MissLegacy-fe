import type { ReactNode } from "react";
import Image from "next/image";
import { Container } from "@/src/components/common";
import { authSeed } from "@/src/data/seeds/auth.seed";
import type { AuthScreenCopy } from "@/src/types/auth.type";
import "@/src/css/auth/authShell.css";

interface AuthShellProps {
  copy: AuthScreenCopy;
  children: ReactNode;
}

/**
 * Responsive two-column desktop / compact one-column mobile authentication layout.
 */
export function AuthShell({ copy, children }: AuthShellProps) {
  const { brandPanel } = authSeed;

  return (
    <section aria-labelledby="auth-page-title" className="ml-auth-shell">
      <Container size="default">
        <div className="ml-auth-shell__grid">
          <aside className="ml-auth-shell__brand" aria-label="Thông tin thương hiệu">
            <div className="ml-auth-shell__brand-header">
              <Image
                src={brandPanel.logoSrc}
                alt={brandPanel.logoAlt}
                width={brandPanel.logoWidth}
                height={brandPanel.logoHeight}
                className="ml-auth-shell__logo-img"
              />
              <div>
                <p className="ml-auth-shell__brand-title">{brandPanel.title}</p>
                <p className="ml-auth-shell__brand-tagline">
                  {brandPanel.tagline}
                </p>
              </div>
            </div>

            <div className="ml-auth-shell__brand-details">
              <ul className="ml-auth-shell__highlights">
                {brandPanel.highlights.map((item) => (
                  <li key={item} className="ml-auth-shell__highlight">
                    {item}
                  </li>
                ))}
              </ul>

              <p className="ml-auth-shell__disclaimer">
                {brandPanel.previewDisclaimer}
              </p>
            </div>
          </aside>

          <div className="ml-auth-shell__card">
            <header>
              <p className="ml-auth-shell__eyebrow">{copy.eyebrow}</p>
              <h1 id="auth-page-title" className="ml-auth-shell__title">
                {copy.title}
              </h1>
              <p className="ml-auth-shell__description">{copy.description}</p>
            </header>

            {children}
          </div>
        </div>
      </Container>
    </section>
  );
}
