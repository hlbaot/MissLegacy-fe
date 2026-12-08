import type { RegistrationStepMeta } from "@/src/types/portal.type";
import "@/src/css/portal/portal.css";

interface StepIndicatorProps {
  steps: RegistrationStepMeta[];
  currentStep: number;
}

/**
 * Accessible six-step progress indicator for contestant registration.
 */
export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <ol className="ml-steps" aria-label="Tiến trình đăng ký dự thi">
      {steps.map((item) => {
        const isActive = item.step === currentStep;
        const isDone = item.step < currentStep;

        return (
          <li
            key={item.id}
            aria-current={isActive ? "step" : undefined}
            className={[
              "ml-steps__item",
              isActive ? "ml-steps__item--active" : "",
              isDone ? "ml-steps__item--done" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <span className="ml-steps__num">{item.step}</span>
            <span>{item.title}</span>
          </li>
        );
      })}
    </ol>
  );
}
