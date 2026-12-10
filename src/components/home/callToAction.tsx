import Link from "next/link";
import { Container } from "@/src/components/common";
import type { CallToActionData } from "@/src/data/seeds/cta.seed";
import "@/src/css/home/callToAction.css";

interface CallToActionProps {
  data: CallToActionData;
}

/**
 * Closing editorial call-to-action band rendered immediately above Footer,
 * showing only ready actions with Miss Legacy heritage styling.
 */
export function CallToAction({ data }: CallToActionProps) {
  const readyActions = data.actions.filter((action) => action.isReady);

  return (
    <section aria-labelledby="cta-heading" className="ml-cta">
      <Container size="default">
        <div className="ml-cta__box">
          <div className="ml-cta__eyebrow-wrap">
            <span
              className="ml-cta__eyebrow-line ml-cta__eyebrow-line--left"
              aria-hidden="true"
            />
            <p className="ml-cta__eyebrow">{data.eyebrow}</p>
            <span
              className="ml-cta__eyebrow-line ml-cta__eyebrow-line--right"
              aria-hidden="true"
            />
          </div>

          <h2 id="cta-heading" className="ml-cta__heading">
            {data.heading}
          </h2>

          <div className="ml-cta__divider" aria-hidden="true">
            <span className="ml-cta__divider-line ml-cta__divider-line--left" />
            <svg
              className="ml-cta__divider-lotus"
              width="30"
              height="18"
              viewBox="0 0 36 22"
              fill="none"
            >
              <path
                d="M18 2.2C20.2 6.2 20.8 10.2 18 14.5C15.2 10.2 15.8 6.2 18 2.2Z"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M18 14.5C21.2 10.5 24.4 8.2 27.6 7.8C26.4 11.8 23.4 14.8 18 15.6"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18 14.5C14.8 10.5 11.6 8.2 8.4 7.8C9.6 11.8 12.6 14.8 18 15.6"
                stroke="currentColor"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18 15.6C22.4 14.4 26.8 14 31.2 14.8C27.8 17.8 23.2 18.8 18 17.6"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.9"
              />
              <path
                d="M18 15.6C13.6 14.4 9.2 14 4.8 14.8C8.2 17.8 12.8 18.8 18 17.6"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.9"
              />
            </svg>
            <span className="ml-cta__divider-line ml-cta__divider-line--right" />
          </div>

          <p className="ml-cta__description">{data.description}</p>

          {readyActions.length > 0 ? (
            <div className="ml-cta__actions">
              {readyActions.map((action) => (
                <Link
                  key={action.id}
                  href={action.href}
                  className={`ml-cta__btn ml-cta__btn--${action.variant}`}
                >
                  <span>{action.label}</span>
                  <span className="ml-cta__btn-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
