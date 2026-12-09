"use client";

import { Suspense } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button, Container } from "@/src/components/common";
import { Footer } from "@/src/components/footer";
import { Header } from "@/src/components/header";
import { layoutSeed } from "@/src/data/seeds/layout.seed";
import "@/src/css/notFound.css";

/**
 * Brand-consistent 404 view for unmatched Miss Legacy routes.
 * Includes Header and Footer because root `app/not-found.tsx` renders outside `(public)/layout.tsx`.
 */
export function NotFound() {
  const router = useRouter();

  function handleGoBack() {
    if (typeof window !== "undefined" && window.history.length > 1) {
      const isExternalReferrer =
        Boolean(document.referrer) &&
        !document.referrer.startsWith(window.location.origin);

      if (!isExternalReferrer) {
        router.back();
        return;
      }
    }

    router.push("/");
  }

  return (
    <>
      <Suspense fallback={<div className="ml-header" aria-hidden="true" />}>
        <Header config={layoutSeed.header} />
      </Suspense>

      <main id="main-content" className="ml-not-found flex-1">
        <div className="ml-not-found__backdrop" aria-hidden="true" />

        <Container size="default" className="ml-not-found__container">
          <section
            aria-labelledby="not-found-heading"
            className="ml-not-found__stage"
          >
            <div className="ml-not-found__logo-wrap" aria-hidden="true">
              <Image
                src={layoutSeed.header.logo.src}
                alt=""
                width={layoutSeed.header.logo.width}
                height={layoutSeed.header.logo.height}
                sizes="(max-width: 640px) 44px, 56px"
                className="ml-not-found__logo"
                priority
              />
            </div>

            <p className="ml-not-found__eyebrow">
              <span className="ml-not-found__eyebrow-line" aria-hidden="true" />
              <span>Miss Legacy · Đại sứ Tinh hoa Sắc Việt</span>
              <span className="ml-not-found__eyebrow-line" aria-hidden="true" />
            </p>

            <p className="ml-not-found__code ml-gold-text" aria-label="Lỗi 404">
              404
            </p>

            <hr
              className="ml-gold-divider ml-not-found__divider"
              aria-hidden="true"
            />

            <h1 id="not-found-heading" className="ml-not-found__title">
              Trang bạn tìm kiếm không tồn tại
            </h1>

            <p className="ml-not-found__description">
              Có thể đường dẫn đã được thay đổi hoặc trang này không còn khả
              dụng. Hãy tiếp tục hành trình cùng Miss Legacy.
            </p>

            <div className="ml-not-found__actions">
              <Button
                variant="primary"
                size="md"
                tone="on-dark"
                href="/"
                className="ml-not-found__action-btn"
              >
                Về trang chủ
              </Button>
              <Button
                variant="secondary"
                size="md"
                tone="on-dark"
                onClick={handleGoBack}
                className="ml-not-found__action-btn"
              >
                Quay lại
              </Button>
            </div>
          </section>
        </Container>
      </main>

      <Footer config={layoutSeed.footer} logo={layoutSeed.header.logo} />
    </>
  );
}
