"use client";

import { useMemo, useState } from "react";
import { FormField, FormMessage, Input } from "@/src/components/auth";
import { Button } from "@/src/components/common";
import type {
  AdminModuleConfig,
  AdminTableRow,
  BannerConfigRow,
  HomepageSectionToggle,
} from "@/src/types/admin/admin.type";
import "@/src/css/pages.css";

interface AdminModuleClientProps {
  config: AdminModuleConfig;
  initialSections?: HomepageSectionToggle[];
  initialBanners?: BannerConfigRow[];
}

const PAGE_SIZE = 5;

/**
 * Interactive Admin CMS module supporting search, filtering, pagination, local edits, and confirmation dialogs.
 */
export function AdminModuleClient({
  config,
  initialSections = [],
  initialBanners = [],
}: AdminModuleClientProps) {
  const [rows, setRows] = useState<AdminTableRow[]>(config.rows);
  const [sections, setSections] =
    useState<HomepageSectionToggle[]>(initialSections);
  const [banners, setBanners] = useState<BannerConfigRow[]>(initialBanners);

  const [query, setQuery] = useState("");
  const [filterValue, setFilterValue] = useState(
    config.filterOptions[0] ?? "Tất cả"
  );
  const [page, setPage] = useState(1);

  const [pendingAction, setPendingAction] = useState<{
    row: AdminTableRow;
    actionLabel: string;
    nextStatus: string;
  } | null>(null);
  const [editingRow, setEditingRow] = useState<AdminTableRow | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const filteredRows = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (
        filterValue !== "Tất cả" &&
        row.status !== filterValue &&
        row.categoryOrRole !== filterValue
      ) {
        return false;
      }
      if (!normalized) {
        return true;
      }
      return (
        row.title.toLowerCase().includes(normalized) ||
        row.code.toLowerCase().includes(normalized)
      );
    });
  }, [rows, query, filterValue]);

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const paginatedRows = filteredRows.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const isVotingReadOnly = config.slug === "binh-chon" || config.slug === "bao-cao";

  function handleConfirmAction() {
    if (!pendingAction) {
      return;
    }
    setRows((prev) =>
      prev.map((row) =>
        row.id === pendingAction.row.id
          ? { ...row, status: pendingAction.nextStatus }
          : row
      )
    );
    setFeedback(
      `Đã cập nhật trạng thái "${pendingAction.actionLabel}" cho ${pendingAction.row.code} trên giao diện Preview.`
    );
    setPendingAction(null);
  }

  function handleSaveEdit() {
    if (!editingRow || !editTitle.trim()) {
      return;
    }
    setRows((prev) =>
      prev.map((row) =>
        row.id === editingRow.id ? { ...row, title: editTitle.trim() } : row
      )
    );
    setFeedback(
      `Đã cập nhật tiêu đề cho ${editingRow.code} trên giao diện Preview.`
    );
    setEditingRow(null);
  }

  return (
    <>
      <div className="ml-admin__page-header">
        <h1 className="ml-admin__page-title">{config.title}</h1>
        <p className="ml-admin__page-desc">{config.description}</p>
      </div>

      <FormMessage
        tone="info"
        message="Môi trường giao diện quản trị thử nghiệm (UI Preview): Chưa kết nối cơ sở dữ liệu, API hay phân quyền máy chủ."
      />

      {config.readOnlyResultsNotice ? (
        <FormMessage tone="error" message={config.readOnlyResultsNotice} />
      ) : null}

      {feedback ? <FormMessage tone="success" message={feedback} /> : null}

      {config.slug === "noi-dung" && sections.length > 0 ? (
        <section className="ml-portal-card" aria-label="Ẩn hiện section Homepage">
          <h2 className="ml-portal-card__title">
            Cấu hình hiển thị các phân khu Homepage
          </h2>
          <ul className="ml-media-slots">
            {sections.map((section) => (
              <li key={section.id} className="ml-media-slot">
                <div>
                  <p className="ml-form-field__label">{section.name}</p>
                  <p className="ml-form-field__hint">{section.note}</p>
                </div>
                <Button
                  variant={section.visible ? "primary" : "secondary"}
                  size="sm"
                  tone="on-light"
                  onClick={() => {
                    setSections((prev) =>
                      prev.map((item) =>
                        item.id === section.id
                          ? { ...item, visible: !item.visible }
                          : item
                      )
                    );
                    setFeedback(
                      `Đã chuyển trạng thái hiển thị của "${section.name}" (UI Preview).`
                    );
                  }}
                >
                  {section.visible ? "Đang hiển thị" : "Đang ẩn"}
                </Button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {config.slug === "banner" && banners.length > 0 ? (
        <section
          className="ml-portal-card"
          aria-label="Cấu hình Banner Desktop và Mobile"
        >
          <h2 className="ml-portal-card__title">
            Cấu hình Banner (Desktop / Mobile / Lịch / CTA)
          </h2>
          <div className="ml-admin__table-wrap">
            <table className="ml-admin__table">
              <thead>
                <tr>
                  <th>Tên Banner</th>
                  <th>Thiết bị</th>
                  <th>Lịch hiển thị</th>
                  <th>CTA</th>
                  <th>Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {banners.map((banner) => (
                  <tr key={banner.id}>
                    <td>{banner.title}</td>
                    <td>{banner.device}</td>
                    <td>{banner.schedule}</td>
                    <td>{banner.ctaLabel}</td>
                    <td>
                      <Button
                        variant={banner.active ? "primary" : "secondary"}
                        size="sm"
                        tone="on-light"
                        onClick={() =>
                          setBanners((prev) =>
                            prev.map((item) =>
                              item.id === banner.id
                                ? { ...item, active: !item.active }
                                : item
                            )
                          )
                        }
                      >
                        {banner.active ? "Đang bật" : "Đang tắt"}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      <div className="ml-filter-bar" role="search">
        <div className="ml-filter-bar__field">
          <label htmlFor="admin-search" className="ml-filter-bar__label">
            Tìm kiếm
          </label>
          <input
            id="admin-search"
            type="search"
            className="ml-filter-bar__input"
            placeholder="Tìm theo mã hoặc tiêu đề..."
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="ml-filter-bar__field">
          <label htmlFor="admin-filter" className="ml-filter-bar__label">
            Lọc trạng thái / nhóm
          </label>
          <select
            id="admin-filter"
            className="ml-filter-bar__select"
            value={filterValue}
            onChange={(event) => {
              setFilterValue(event.target.value);
              setPage(1);
            }}
          >
            {config.filterOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="ml-admin__table-wrap">
        <table className="ml-admin__table">
          <thead>
            <tr>
              <th>Mã</th>
              <th>Tiêu đề</th>
              <th>Phân loại / Vai trò</th>
              <th>Trạng thái</th>
              <th>Cập nhật</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRows.length > 0 ? (
              paginatedRows.map((row) => (
                <tr key={row.id}>
                  <td>{row.code}</td>
                  <td>{row.title}</td>
                  <td>{row.categoryOrRole}</td>
                  <td>{row.status}</td>
                  <td>{row.updatedAt}</td>
                  <td>
                    <div className="ml-portal-switcher">
                      {!isVotingReadOnly ? (
                        <Button
                          variant="secondary"
                          size="sm"
                          tone="on-light"
                          onClick={() => {
                            setEditingRow(row);
                            setEditTitle(row.title);
                          }}
                        >
                          Chỉnh sửa
                        </Button>
                      ) : null}

                      {config.supportsReviewActions ? (
                        <>
                          <Button
                            variant="primary"
                            size="sm"
                            tone="on-light"
                            onClick={() =>
                              setPendingAction({
                                row,
                                actionLabel: "Duyệt hồ sơ",
                                nextStatus: "Đã được duyệt",
                              })
                            }
                          >
                            Duyệt
                          </Button>
                          <Button
                            variant="tertiary"
                            size="sm"
                            tone="on-light"
                            onClick={() =>
                              setPendingAction({
                                row,
                                actionLabel: "Yêu cầu bổ sung",
                                nextStatus: "Cần bổ sung",
                              })
                            }
                          >
                            Bổ sung
                          </Button>
                        </>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6}>Không có dữ liệu phù hợp bộ lọc.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="ml-admin__pagination">
        <span>
          Trang {page}/{totalPages} ({filteredRows.length} bản ghi)
        </span>
        <div className="ml-portal-switcher">
          <Button
            variant="secondary"
            size="sm"
            tone="on-light"
            disabled={page <= 1}
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
          >
            Trước
          </Button>
          <Button
            variant="secondary"
            size="sm"
            tone="on-light"
            disabled={page >= totalPages}
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
          >
            Sau
          </Button>
        </div>
      </div>

      {pendingAction ? (
        <div className="ml-dialog-backdrop" role="presentation">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-confirm-title"
            className="ml-dialog"
          >
            <h2 id="admin-confirm-title" className="ml-dialog__title">
              Xác nhận: {pendingAction.actionLabel}
            </h2>
            <p className="ml-dialog__desc">
              Bạn xác nhận thực hiện thao tác trên bản ghi{" "}
              <strong>{pendingAction.row.code}</strong> (chỉ mô phỏng trên UI)?
            </p>
            <div className="ml-dialog__actions">
              <Button
                variant="secondary"
                size="sm"
                tone="on-light"
                onClick={() => setPendingAction(null)}
              >
                Hủy
              </Button>
              <Button
                variant="primary"
                size="sm"
                tone="on-light"
                onClick={handleConfirmAction}
              >
                Xác nhận
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      {editingRow ? (
        <div className="ml-dialog-backdrop" role="presentation">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-edit-title"
            className="ml-dialog"
          >
            <h2 id="admin-edit-title" className="ml-dialog__title">
              Chỉnh sửa {editingRow.code} (UI Preview)
            </h2>
            <FormField id="admin-edit-input" label="Tiêu đề">
              <Input
                id="admin-edit-input"
                value={editTitle}
                onChange={(event) => setEditTitle(event.target.value)}
              />
            </FormField>
            <div className="ml-dialog__actions">
              <Button
                variant="secondary"
                size="sm"
                tone="on-light"
                onClick={() => setEditingRow(null)}
              >
                Đóng
              </Button>
              <Button
                variant="primary"
                size="sm"
                tone="on-light"
                onClick={handleSaveEdit}
              >
                Lưu (Preview)
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
