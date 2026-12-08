import { Button, Container, SectionTitle } from "@/src/components/common";
import type { CallToActionData } from "@/src/data/seeds/cta.seed";
import "@/src/css/home/callToAction.css";

interface CallToActionProps {
  data: CallToActionData;
}

/**
 * Closing call-to-action band rendered immediately above Footer, showing only ready actions.
 */
export function CallToAction({ data }: CallToActionProps) {
  const readyActions = data.actions.filter((action) => action.isReady);

  return (
    <section aria-labelledby="cta-heading" className="ml-cta">
      <Container size="default">
        <div className="ml-cta__box">
          <SectionTitle
            id="cta-heading"
            eyebrow={data.eyebrow}
            heading={data.heading}
            description={data.description}
            align="center"
            headingAs="h2"
            tone="on-dark"
          />

          {readyActions.length > 0 ? (
            <div className="ml-cta__actions">
              {readyActions.map((action) => (
                <Button
                  key={action.id}
                  variant={action.variant}
                  size="lg"
                  tone="on-dark"
                  href={action.href}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
