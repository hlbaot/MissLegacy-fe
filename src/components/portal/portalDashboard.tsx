"use client";

import { useState, type FormEvent } from "react";
import { FormField, FormMessage, Input } from "@/src/components/auth";
import { Button } from "@/src/components/common";
import type {
  Application,
  ApplicationStatus,
  PortalMediaSlot,
  PortalNotificationItem,
  PortalStatusMeta,
} from "@/src/types/portal.type";

interface PortalDashboardProps {
  initialApplication: Application;
  statusMeta: Record<ApplicationStatus, PortalStatusMeta>;
  mediaSlots: PortalMediaSlot[];
  notifications: PortalNotificationItem[];
}

/**
 * Contestant portal dashboard with local-only edit preview and status switcher for Backend alignment.
 */
export function PortalDashboard({
  initialApplication,
  statusMeta,
  mediaSlots,
  notifications,
}: PortalDashboardProps) {
  const [application, setApplication] = useState<Application>(initialApplication);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const currentStatusMeta = statusMeta[application.status];
  const allStatuses: ApplicationStatus[] = [
    "draft",
    "under_review",
    "needs_supplement",
    "approved",
  ];

  function handleSaveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveMessage(
      "Đã cập nhật bản xem trước thông tin trên giao diện cục bộ (chưa lưu về máy chủ)."
    );
  }

  return (
    <>
      <div className="ml-portal-top">
        <article className="ml-portal-card">
          <div className="ml-portal-card__header">
            <h2 className="ml-portal-card__title">Tổng quan & Mã hồ sơ</h2>
            <p className="ml-portal-card__subtitle">
              Mã hồ sơ: <strong>{application.applicationCode}</strong> (Dữ liệu
              minh họa)
            </p>
          </div>

          <span className={`ml-status-pill ml-status-pill--${application.status}`}>
            {currentStatusMeta.label}
          </span>
          <p className="ml-policy-card__desc">{currentStatusMeta.description}</p>
          <p className="ml-form-field__hint">{application.updatedAtLabel}</p>
        </article>

        <article className="ml-portal-card">
          <div className="ml-portal-card__header">
            <h2 className="ml-portal-card__title">
              Minh họa trạng thái xét duyệt
            </h2>
            <p className="ml-portal-card__subtitle">
              Trạng thái UI dự kiến để đối chiếu nghiệp vụ Backend sau này.
            </p>
          </div>

          <div
            className="ml-portal-switcher"
            role="group"
            aria-label="Chọn trạng thái minh họa"
          >
            {allStatuses.map((statusKey) => (
              <button
                key={statusKey}
                type="button"
                className={`ml-portal-switcher__btn ${
                  application.status === statusKey
                    ? "ml-portal-switcher__btn--active"
                    : ""
                }`}
                onClick={() =>
                  setApplication((prev) => ({ ...prev, status: statusKey }))
                }
              >
                {statusMeta[statusKey].label}
              </button>
            ))}
          </div>
        </article>
      </div>

      <div className="ml-portal-grid">
        <form className="ml-portal-card" onSubmit={handleSaveProfile}>
          <div className="ml-portal-card__header">
            <h2 className="ml-portal-card__title">
              Quản lý & Chỉnh sửa thông tin cá nhân
            </h2>
            <p className="ml-portal-card__subtitle">
              Dữ liệu riêng tư chỉ hiển thị trong cổng thí sinh, không công khai
              trên trang Thí sinh.
            </p>
          </div>

          {saveMessage ? (
            <FormMessage tone="success" message={saveMessage} />
          ) : null}

          <div className="ml-portal-fields">
            <FormField id="portal-name" label="Họ và tên">
              <Input
                id="portal-name"
                value={application.personal.fullName}
                onChange={(event) =>
                  setApplication((prev) => ({
                    ...prev,
                    personal: {
                      ...prev.personal,
                      fullName: event.target.value,
                    },
                  }))
                }
              />
            </FormField>

            <FormField id="portal-hometown" label="Quê quán / Nơi sinh sống">
              <Input
                id="portal-hometown"
                value={application.personal.hometown}
                onChange={(event) =>
                  setApplication((prev) => ({
                    ...prev,
                    personal: {
                      ...prev.personal,
                      hometown: event.target.value,
                    },
                  }))
                }
              />
            </FormField>

            <FormField id="portal-languages" label="Ngoại ngữ">
              <Input
                id="portal-languages"
                value={application.eligibility.languages}
                onChange={(event) =>
                  setApplication((prev) => ({
                    ...prev,
                    eligibility: {
                      ...prev.eligibility,
                      languages: event.target.value,
                    },
                  }))
                }
              />
            </FormField>
          </div>

          <Button type="submit" variant="primary" size="md" tone="on-light">
            Lưu thay đổi (UI Preview)
          </Button>
        </form>

        <div className="ml-portal-fields">
          <article className="ml-portal-card">
            <div className="ml-portal-card__header">
              <h2 className="ml-portal-card__title">
                Bổ sung ảnh, video và tài liệu
              </h2>
              <p className="ml-portal-card__subtitle">
                Chức năng tải tệp sẽ được kích hoạt khi tích hợp hệ thống lưu
                trữ.
              </p>
            </div>

            <ul className="ml-media-slots">
              {mediaSlots.map((slot) => (
                <li key={slot.id} className="ml-media-slot">
                  <div>
                    <p className="ml-form-field__label">{slot.label}</p>
                    <p className="ml-form-field__hint">{slot.requirement}</p>
                  </div>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    tone="on-light"
                    disabled
                    title="Chưa tích hợp upload tệp thật"
                  >
                    {slot.stateLabel}
                  </Button>
                </li>
              ))}
            </ul>
          </article>

          <article className="ml-portal-card">
            <div className="ml-portal-card__header">
              <h2 className="ml-portal-card__title">Thông báo từ BTC</h2>
            </div>

            {notifications.map((item) => (
              <FormMessage
                key={item.id}
                tone="info"
                message={`${item.title}: ${item.message}`}
              />
            ))}
          </article>
        </div>
      </div>
    </>
  );
}
