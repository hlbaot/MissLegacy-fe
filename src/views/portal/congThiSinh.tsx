import { Container, PageHero } from "@/src/components/common";
import { PortalDashboard } from "@/src/components/portal/portalDashboard";
import { portalSeed } from "@/src/data/seeds/portal.seed";
import "@/src/css/pages.css";
import "@/src/css/portal/portal.css";

/**
 * Contestant portal view for application overview, editing, media supplement slots, and BTC notices.
 */
export function CongThiSinh() {
  return (
    <>
      <PageHero
        data={{
          eyebrow: "Cổng thí sinh",
          title: "Quản lý Hồ sơ Dự thi",
          description:
            "Theo dõi trạng thái xét duyệt dự kiến, chỉnh sửa thông tin cá nhân, bổ sung tư liệu và nhận thông báo từ Ban Tổ Chức.",
        }}
      />

      <section aria-label="Bảng điều khiển cổng thí sinh" className="ml-portal-section">
        <Container size="default">
          <PortalDashboard
            initialApplication={portalSeed.previewApplication}
            statusMeta={portalSeed.statusMeta}
            mediaSlots={portalSeed.mediaSlots}
            notifications={portalSeed.notifications}
          />
        </Container>
      </section>
    </>
  );
}
