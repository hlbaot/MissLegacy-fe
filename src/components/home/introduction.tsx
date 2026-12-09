import Image from "next/image";
import { Container, SectionTitle } from "@/src/components/common";
import type { IntroductionData } from "@/src/types/home.type";
import "@/src/css/home/introduction.css";

interface IntroductionProps {
  data: IntroductionData;
}

/**
 * Editorial introduction section presenting Miss Legacy's positioning and cultural mission.
 */
export function Introduction({ data }: IntroductionProps) {
  return (
    <section
      id="gioi-thieu"
      aria-labelledby="intro-heading"
      className="ml-intro"
    >
      <Container size="default">
        <SectionTitle
          id="intro-heading"
          eyebrow={data.eyebrow}
          heading={data.heading}
          tone="on-light"
          className="ml-intro__heading"
        />

        <div className="ml-intro__grid">
          <div className="ml-intro__content">
            <p className="ml-intro__lead">{data.lead}</p>
            <p className="ml-intro__body">{data.body}</p>
          </div>

          <div className="ml-intro__visual">
            <Image
              src="/images/hoa_sen.png"
              alt={data.imageLabel}
              width={1291}
              height={1218}
              sizes="(min-width: 1280px) 430px, (min-width: 768px) 37vw, (min-width: 480px) 350px, 90vw"
              className="ml-intro__image"
            />
          </div>
        </div>

        <ul className="ml-intro__highlights" role="list">
          {data.highlights.map((item) => (
            <li key={item} className="ml-intro__highlight-item">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
