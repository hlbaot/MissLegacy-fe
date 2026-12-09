"use client";

import { useEffect, useRef } from "react";
import { Button, Container, SectionTitle } from "@/src/components/common";
import type { EcosystemData } from "@/src/types/home.type";
import "@/src/css/home/missionOverview.css";

interface MissionOverviewProps {
  mission: string;
  ecosystem: Pick<EcosystemData, "mainComponents" | "mainComponentsTitle">;
}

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
      <Container size="default" className="ml-mission-overview__layout">
        <SectionTitle
          id="mission-overview-heading"
          heading="Sứ mệnh & Giá trị"
          description={mission}
          className="ml-mission-overview__mission"
        />

        <section
          id="he-sinh-thai"
          aria-labelledby="mission-ecosystem-heading"
          className="ml-mission-overview__ecosystem"
        >
          <SectionTitle
            id="mission-ecosystem-heading"
            heading="Hệ sinh thái Miss Legacy"
          />

          <ul
            aria-label={ecosystem.mainComponentsTitle}
            className="ml-mission-overview__components"
            role="list"
          >
            {ecosystem.mainComponents.map(({ id, title, subtitle, summary }) => (
              <li key={id} className="ml-mission-overview__component">
                <h3>{title}</h3>
                <p className="ml-mission-overview__subtitle">{subtitle}</p>
                <p className="ml-mission-overview__purpose">{summary}</p>
              </li>
            ))}
          </ul>

          <div className="ml-mission-overview__action">
            <Button href="/gioi-thieu">Tìm hiểu về Miss Legacy</Button>
          </div>
        </section>
      </Container>
    </section>
  );
}
