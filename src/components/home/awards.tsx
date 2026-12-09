import Image from "next/image";
import {
  Container,
  ImagePlaceholder,
  SectionTitle,
} from "@/src/components/common";
import type { AwardsData } from "@/src/types/award.type";
import "@/src/css/home/awards.css";

interface AwardsProps {
  data: AwardsData;
  layout?: "default" | "home";
}

/**
 * Official titles and awards showcase with distinct visual hierarchy for the Grand Ambassador, Runner-ups, and 8 Special Titles.
 */
export function Awards({ data, layout = "default" }: AwardsProps) {
  const { grandAward, runnerUpAwards } = data;
  const isHome = layout === "home";

  return (
    <section
      id="giai-thuong"
      aria-labelledby="awards-heading"
      className={isHome ? "ml-awards ml-awards--home" : "ml-awards"}
    >
      <Container size="default">
        <div className="ml-awards__header">
          <SectionTitle
            id="awards-heading"
            eyebrow={data.eyebrow}
            heading={data.heading}
            description={data.description}
            align="center"
            headingAs="h2"
            tone="on-dark"
          />
        </div>

        <article className="ml-awards__grand">
          <div className="ml-awards__grand-visual">
            <Image
              src="/images/vuong_mien.png"
              alt={grandAward.imageLabel ?? data.awardVisualLabel}
              width={1774}
              height={887}
              sizes={isHome ? "(min-width: 1200px) 520px, (min-width: 768px) 44vw, 92vw" : "(min-width: 1024px) 42vw, 92vw"}
              className="ml-awards__grand-image"
            />
          </div>

          <div className="ml-awards__grand-content">
            <span className="ml-awards__rank-tag">Danh hiệu cao quý nhất</span>
            <h3 className="ml-awards__grand-title">{grandAward.title}</h3>
            {grandAward.englishSubtitle ? (
              <p className="ml-awards__value-label">
                ({grandAward.englishSubtitle})
              </p>
            ) : null}

            <div className="ml-awards__values">
              <div className="ml-awards__value-row">
                <span className="ml-awards__value-label">Vương miện</span>
                <span className="ml-awards__value-amount">
                  {grandAward.crownValue}
                </span>
              </div>
              <div className="ml-awards__value-row">
                <span className="ml-awards__value-label">Tiền mặt</span>
                <span className="ml-awards__value-amount">
                  {grandAward.cashValue}
                </span>
              </div>
            </div>

            <ul className="ml-awards__benefits">
              {grandAward.benefits.map((benefit) => (
                <li key={benefit} className="ml-awards__benefit-item">
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </article>

        <div className="ml-awards__runners">
          {runnerUpAwards.map((award) => (
            <article key={award.id} className="ml-awards__runner-card">
              <div className="ml-awards__runner-heading">
                <h3 className="ml-awards__runner-title">{award.title}</h3>
                {award.englishSubtitle ? (
                  <p className="ml-awards__value-label">
                    ({award.englishSubtitle})
                  </p>
                ) : null}
              </div>

              <div className="ml-awards__values">
                <div className="ml-awards__value-row">
                  <span className="ml-awards__value-label">Vương miện</span>
                  <span className="ml-awards__value-amount">
                    {award.crownValue}
                  </span>
                </div>
                <div className="ml-awards__value-row">
                  <span className="ml-awards__value-label">Tiền mặt</span>
                  <span className="ml-awards__value-amount">
                    {award.cashValue}
                  </span>
                </div>
              </div>

              <ul className="ml-awards__benefits">
                {award.benefits.map((benefit) => (
                  <li key={benefit} className="ml-awards__benefit-item">
                    {benefit}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="ml-awards__special-section">
          <div className="ml-awards__special-layout">
            <div>
              <h3 className="ml-awards__special-heading">
                {data.specialTitlesHeading}
              </h3>
              <ol className="ml-awards__special-grid">
                {data.specialTitles.map((item) => (
                  <li key={item.id} className="ml-awards__special-item">
                    <span className="ml-awards__special-order">
                      {item.order}
                    </span>
                    <span className="ml-awards__special-name">
                      {item.title}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {!isHome && (
              <div>
                <ImagePlaceholder
                  aspectRatio="4/5"
                  label={data.awardVisualLabel}
                  tone="on-dark"
                />
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
