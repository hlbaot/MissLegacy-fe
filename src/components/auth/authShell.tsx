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
 * Unified luxury heritage editorial authentication frame with atmospheric Tràng An backdrop.
 */
export function AuthShell({ copy, children }: AuthShellProps) {
  const { brandPanel } = authSeed;

  return (
    <section aria-labelledby="auth-page-title" className="ml-auth-shell">
      <Container size="default">
        <div className="ml-auth-shell__frame">
          <aside
            className="ml-auth-shell__brand"
            aria-label="Thông tin thương hiệu"
          >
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

            <div className="ml-auth-shell__brand-footer">
              <div className="ml-auth-shell__hairline" aria-hidden="true" />
              <p className="ml-auth-shell__quote">
                “Tinh Hoa Sắc Việt - Tỏa Sáng Toàn Cầu”
              </p>
              <p className="ml-auth-shell__quote-en">
                From Vietnamese Legacy to Global Identity
              </p>
              <p className="ml-auth-shell__footnote">
                {brandPanel.previewDisclaimer}
              </p>
            </div>
          </aside>

          <div className="ml-auth-shell__card">
            <header className="ml-auth-shell__header">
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
