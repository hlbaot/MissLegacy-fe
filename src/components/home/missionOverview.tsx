"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Button, Container, SectionTitle } from "@/src/components/common";
import type { EcosystemData } from "@/src/types/home.type";
import "@/src/css/home/missionOverview.css";

interface MissionOverviewProps {
  mission: string;
  ecosystem: Pick<EcosystemData, "mainComponents" | "mainComponentsTitle">;
}

const ecosystemImages: Partial<
  Record<string, { src: string; alt: string; width: number; height: number }>
> = {
  "eco-miss-legacy": {
    src: "/images/vuong_mien.png",
    alt: "Vương miện Đại sứ Tinh hoa Sắc Việt",
    width: 1774,
    height: 887,
  },
  "eco-awards": {
    src: "/images/hoa_sen.png",
    alt: "Cụm hoa sen của Legacy Women Awards",
    width: 1291,
    height: 1218,
  },
};

export function MissionOverview({ mission, ecosystem }: MissionOverviewProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = document.querySelector<HTMLElement>(".ml-header");
    if (!section || !header) {
      return;
    }

    const updateHeaderHeight = () => {
      const height = Math.ceil(header.getBoundingClientRect().height);
      section.style.setProperty("--ml-header-height", `${height}px`);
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
      <Container size="default">
        <SectionTitle
          id="mission-overview-heading"
          heading="Sứ mệnh & Giá trị"
          description={mission}
          align="center"
        />

        <div className="ml-mission-overview__divider" aria-hidden="true" />

        <section id="he-sinh-thai" aria-labelledby="mission-ecosystem-heading">
          <SectionTitle
            id="mission-ecosystem-heading"
            heading="Hệ sinh thái Miss Legacy"
            align="center"
          />

          <ul
            aria-label={ecosystem.mainComponentsTitle}
            className="ml-mission-overview__components"
            role="list"
          >
            {ecosystem.mainComponents.map(({ id, title, subtitle, summary }) => {
              const image = ecosystemImages[id];

              return (
                <li key={id} className="ml-mission-overview__component">
                  {image && (
                    <div className="ml-mission-overview__visual">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes="(min-width: 1024px) 460px, (min-width: 360px) 47vw, 90vw"
                        className="ml-mission-overview__image"
                      />
                    </div>
                  )}
                  <h3>{title}</h3>
                  <p className="ml-mission-overview__subtitle">{subtitle}</p>
                  <p className="ml-mission-overview__purpose">{summary}</p>
                </li>
              );
            })}
          </ul>

          <div className="ml-mission-overview__action">
            <Button href="/gioi-thieu">Tìm hiểu về Miss Legacy</Button>
          </div>
        </section>
      </Container>
    </section>
  );
}
