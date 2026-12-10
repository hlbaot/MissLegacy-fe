"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import "@/src/css/home/missionOverview.css";

interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
}

const featureCards: FeatureCardItem[] = [
  {
    id: "miss-legacy",
    title: "MISS LEGACY",
    description:
      "Tìm kiếm và đồng hành cùng những đại sứ trẻ mang bản sắc văn hóa Việt vươn ra thế giới.",
    imageSrc: "/images/missLegacy.png",
    imageAlt: "Miss Legacy – Đại sứ trẻ mang bản sắc văn hóa Việt",
    href: "/gioi-thieu",
  },
  {
    id: "legacy-women-awards",
    title: "LEGACY WOMEN AWARDS",
    description:
      "Vinh danh những người phụ nữ kiến tạo giá trị, lan tỏa tinh thần mạnh mẽ và truyền cảm hứng tích cực cho xã hội.",
    imageSrc: "/images/legacyWomen.png",
    imageAlt: "Legacy Women Awards – Vinh danh Phụ nữ Kiến tạo Di sản",
    href: "/legacy-women-awards",
  },
];

/**
 * Editorial showcase section introducing Miss Legacy and Legacy Women Awards
 * directly below the homepage Hero Banner.
 */
export function MissionOverview() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = document.querySelector<HTMLElement>(".ml-header");
    if (!section || !header) {
      return;
    }

    const updateHeaderHeight = () => {
      const height = Math.ceil(header.getBoundingClientRect().height);
      section.style.setProperty("--visible-header-height", `${height}px`);
    };

    updateHeaderHeight();

    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);
    window.addEventListener("resize", updateHeaderHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="su-menh"
      aria-labelledby="mission-overview-heading"
      className="ml-mission-overview"
    >
      <div className="ml-mo__container">
        <header className="ml-mo__header">
          <h2 id="mission-overview-heading" className="ml-mo__heading">
            Hơn cả một danh hiệu
          </h2>
          <p className="ml-mo__lead">
            Hành trình tôn vinh vẻ đẹp, trí tuệ và bản lĩnh của người Việt, từ
            những đại sứ trẻ mang bản sắc văn hóa vươn ra thế giới đến những
            người phụ nữ kiến tạo giá trị, truyền cảm hứng cho cộng đồng.
          </p>
        </header>

        <div className="ml-mo__divider" aria-hidden="true">
          <span className="ml-mo__divider-line" />
          <svg
            width="24"
            height="16"
            viewBox="0 0 24 16"
            fill="none"
            className="ml-mo__divider-lotus"
          >
            <path
              d="M12 1C13.9 4.5 14.5 7.5 12 11C9.5 7.5 10.1 4.5 12 1Z"
              fill="currentColor"
            />
            <path
              d="M12 11C15.2 8.2 18.2 7.2 21.5 8.4C18.8 11.4 15.6 12.4 12 11Z"
              fill="currentColor"
              opacity="0.85"
            />
            <path
              d="M12 11C8.8 8.2 5.8 7.2 2.5 8.4C5.2 11.4 8.4 12.4 12 11Z"
              fill="currentColor"
              opacity="0.85"
            />
          </svg>
          <span className="ml-mo__divider-line" />
        </div>

        <div className="ml-mo__grid">
          {featureCards.map((card) => (
            <article key={card.id} className="ml-mo-card">
              <div className="ml-mo-card__media">
                <Image
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  width={1448}
                  height={1086}
                  sizes="(min-width: 768px) 46vw, 94vw"
                  className="ml-mo-card__img"
                />
              </div>

              <div className="ml-mo-card__body">
                <div className="ml-mo-card__title-row">
                  <span className="ml-mo-card__title-line" aria-hidden="true" />
                  <h3 className="ml-mo-card__title">{card.title}</h3>
                  <span className="ml-mo-card__title-line" aria-hidden="true" />
                </div>

                <p className="ml-mo-card__desc">{card.description}</p>

                <Link href={card.href} className="ml-mo-card__cta">
                  <span>Tìm hiểu thêm</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
