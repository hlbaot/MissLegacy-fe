import Image from "next/image";
import Link from "next/link";
import { Container } from "@/src/components/common";
import { assetsManifest } from "@/src/data/assets.manifest";
import type { HeroBannerData } from "@/src/types/home.type";
import "@/src/css/home/heroBanner.css";

interface HeroBannerProps {
  data: HeroBannerData;
}

/**
 * Full-width centered editorial hero banner for the homepage.
 */
export function HeroBanner({ data }: HeroBannerProps) {
  const artwork = assetsManifest.editorial.heroKeyVisual.src;
  const registerCta = data.ctas.find((cta) => cta.id === "hero-register");
  const voteCta = data.ctas.find((cta) => cta.id === "hero-vote");

  return (
    <section aria-labelledby="hero-heading" className="ml-hero">
      {artwork && (
        <div className="ml-hero__visual">
          <Image
            src={artwork}
            alt={data.keyVisualLabel}
            fill
            sizes="100vw"
            preload
            className="ml-hero__artwork"
          />
        </div>
      )}
      <Container size="default">
        <div className="ml-hero__content">
          <div className="ml-hero__brand-lockup">
            <Image
              src="/logo.png"
              alt="Miss Legacy"
              width={468}
              height={936}
              sizes="(min-width: 1200px) 64px, (min-width: 768px) 5vw, 32px"
              className="ml-hero__logo"
              loading="eager"
            />
            <p className="ml-hero__lockup-line ml-hero__lockup-line--sm">
              ĐẠI SỨ
            </p>
            <p className="ml-hero__lockup-line">TINH HOA SẮC VIỆT</p>
            <p className="ml-hero__lockup-sub">MISS LEGACY VIETNAM</p>
          </div>

          <h1 id="hero-heading" className="ml-hero__title">
            MISS LEGACY 2027
          </h1>

          <p className="ml-hero__slogan-vi">
            TINH HOA SẮC VIỆT – TỎA SÁNG TOÀN CẦU
          </p>

          <div className="ml-hero__divider" aria-hidden="true">
            <span className="ml-hero__divider-line" />
            <svg
              width="20"
              height="14"
              viewBox="0 0 24 16"
              fill="none"
              className="ml-hero__divider-icon"
            >
              <path
                d="M12 1C13.8 4.4 14.5 7.4 12 11C9.5 7.4 10.2 4.4 12 1Z"
                fill="currentColor"
              />
              <path
                d="M12 11C15 8.5 18 7.5 21 8.5C18.5 11.2 15.5 12.2 12 11Z"
                fill="currentColor"
                opacity="0.85"
              />
              <path
                d="M12 11C9 8.5 6 7.5 3 8.5C5.5 11.2 8.5 12.2 12 11Z"
                fill="currentColor"
                opacity="0.85"
              />
            </svg>
            <span className="ml-hero__divider-line" />
          </div>

          <p className="ml-hero__description">
            Hành trình tìm kiếm những đại sứ trẻ mang bản sắc văn hóa Việt Nam
            lan tỏa giá trị di sản và quảng bá hình ảnh đất nước ra thế giới.
          </p>

          <div className="ml-hero__badge">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="4"
                width="18"
                height="17"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M8 2V6M16 2V6M3 10H21"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span>CHÍNH THỨC KHỞI ĐỘNG – MÙA GIẢI 2027</span>
          </div>

          <div className="ml-hero__ctas">
            {registerCta?.enabled && registerCta.href ? (
              <Link
                href={registerCta.href}
                className="ml-hero__pill-btn ml-hero__pill-btn--register"
                title={registerCta.statusNote}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M11 4H4C2.9 4 2 4.9 2 6V20C2 21.1 2.9 22 4 22H18C19.1 22 20 21.1 20 20V13"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18.5 2.5C19.3 1.7 20.7 1.7 21.5 2.5C22.3 3.3 22.3 4.7 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Đăng ký dự thi</span>
                <span aria-hidden="true">→</span>
              </Link>
            ) : null}

            {voteCta?.enabled && voteCta.href ? (
              <Link
                href={voteCta.href}
                className="ml-hero__pill-btn"
                title={voteCta.statusNote}
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 21C12 21 3 14.5 3 8.5C3 5.4 5.4 3 8.5 3C10.3 3 11.9 3.9 12 5.2C12.1 3.9 13.7 3 15.5 3C18.6 3 21 5.4 21 8.5C21 14.5 12 21 12 21Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Bình chọn</span>
                <span aria-hidden="true">→</span>
              </Link>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
