import Link from "next/link";
import { FormMessage } from "@/src/components/auth";
import { adminSeed } from "@/src/data/seeds/admin/admin.seed";

/**
 * Admin CMS Dashboard view displaying preview-labeled metrics and module shortcuts.
 */
export function AdminDashboardView() {
  return (
    <>
      <div className="ml-admin__page-header">
        <h1 className="ml-admin__page-title">Dashboard Quản trị</h1>
        <p className="ml-admin__page-desc">
          Tổng quan 12 phân hệ quản trị Miss Legacy (UI Preview — chưa kết nối
          Backend).
        </p>
      </div>

      <FormMessage
        tone="info"
        message="Tất cả số liệu dưới đây được gắn nhãn minh họa hoặc đối chiếu theo tài liệu hiện có; chưa có số liệu vận hành thực tế."
      />

      <div className="ml-admin__stats">
        {adminSeed.dashboardStats.map((stat) => (
          <article key={stat.id} className="ml-admin__stat-card">
            <span className="ml-policy-card__status">{stat.previewBadge}</span>
            <p className="ml-admin__stat-label">{stat.label}</p>
            <p className="ml-admin__stat-value">{stat.value}</p>
            <p className="ml-form-field__hint">{stat.note}</p>
          </article>
        ))}
      </div>

      <section className="ml-portal-card" aria-label="Danh sách phân hệ CMS">
        <h2 className="ml-portal-card__title">Truy cập nhanh 12 phân hệ</h2>
        <div className="ml-portal-switcher">
          {adminSeed.navigation.map((item) => (
            <Link
              key={item.slug}
              href={item.href}
              className="ml-portal-switcher__btn"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
