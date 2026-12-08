import { Container, PageHero } from "@/src/components/common";
import { ApplicationForm } from "@/src/components/portal/applicationForm";
import { portalSeed } from "@/src/data/seeds/portal.seed";
import "@/src/css/portal/portal.css";

/**
 * Six-step contestant registration view.
 */
export function DangKyDuThi() {
  return (
    <>
      <PageHero
        data={{
          eyebrow: "Đăng ký dự thi",
          title: "Hồ sơ Dự thi Miss Legacy",
          description:
            "Hoàn thiện 06 bước thông tin dự kiến theo cấu trúc hồ sơ của chương trình Đại sứ Tinh hoa Sắc Việt.",
        }}
      />

      <section
        aria-label="Biểu mẫu đăng ký dự thi"
        className="ml-portal-section"
      >
        <Container size="default">
          <ApplicationForm
            steps={portalSeed.registrationSteps}
            initialApplication={portalSeed.previewApplication}
          />
        </Container>
      </section>
    </>
  );
}
