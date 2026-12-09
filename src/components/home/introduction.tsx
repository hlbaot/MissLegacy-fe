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
        <div className="ml-intro__grid">
          <div className="ml-intro__content">
            <SectionTitle
              id="intro-heading"
              eyebrow={data.eyebrow}
              heading={data.heading}
              align="left"
              headingAs="h2"
              tone="on-light"
            />
            <p className="ml-intro__lead">{data.lead}</p>
            <p className="ml-intro__body">{data.body}</p>

            <ul className="ml-intro__highlights">
              {data.highlights.map((item) => (
                <li key={item} className="ml-intro__highlight-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="ml-intro__visual">
            <Image
              src="/images/hoa_sen.png"
              alt={data.imageLabel}
              width={1291}
              height={1218}
              className="ml-intro__image"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
