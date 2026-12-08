"use client";

import { useMemo, useState } from "react";
import { FormField, FormMessage, Input } from "@/src/components/auth";
import { Button, ContestantCard, ImagePlaceholder } from "@/src/components/common";
import { VotingConfirmDialog } from "@/src/components/voting/votingConfirmDialog";
import { VotingRoundBanner } from "@/src/components/voting/votingRoundBanner";
import type { ContestantProfile } from "@/src/types/contestant.type";
import type { CompetitionRoundFilter } from "@/src/types/pages.type";
import type { VotingStatus, VotingSystemConfig } from "@/src/types/voting.type";

interface VotingFlowClientProps {
  config: VotingSystemConfig;
  contestants: ContestantProfile[];
  roundOptions: Array<{ value: CompetitionRoundFilter; label: string }>;
}

/**
 * Full 5-step voting UI preview flow: Contestant List -> Profile -> Verify -> Confirm -> Result.
 */
export function VotingFlowClient({
  config,
  contestants,
  roundOptions,
}: VotingFlowClientProps) {
  const [statusMode, setStatusMode] = useState<VotingStatus>(config.status);
  const [query, setQuery] = useState("");
  const [round, setRound] = useState<CompetitionRoundFilter>("all");
  const [selectedContestant, setSelectedContestant] =
    useState<ContestantProfile | null>(null);
  const [isVerifiedPreview, setIsVerifiedPreview] = useState(false);
  const [verifyInput, setVerifyInput] = useState("");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [voteFeedback, setVoteFeedback] = useState<{
    tone: "info" | "error" | "success";
    message: string;
  } | null>(null);

  const visibleContestants = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return contestants.filter((item) => {
      if (statusMode !== "open" && item.isPreviewPlaceholder) {
        return false;
      }
      if (round !== "all" && item.round && item.round !== round) {
        return false;
      }
      if (!normalized) {
        return true;
      }
      return (
        item.fullName.toLowerCase().includes(normalized) ||
        item.sbd.toLowerCase().includes(normalized)
      );
    });
  }, [contestants, query, round, statusMode]);

  function handleSelectForVote(contestant: ContestantProfile) {
    setSelectedContestant(contestant);
    setVoteFeedback(null);
  }

  function handleOpenConfirm() {
    if (statusMode !== "open") {
      setVoteFeedback({
        tone: "error",
        message: "Cổng bình chọn hiện chưa mở hoặc đã kết thúc.",
      });
      return;
    }
    if (!selectedContestant) {
      setVoteFeedback({
        tone: "error",
        message: "Vui lòng chọn một thí sinh trước khi bình chọn.",
      });
      return;
    }
    if (!isVerifiedPreview) {
      setVoteFeedback({
        tone: "error",
        message: "Vui lòng hoàn tất bước xác thực minh họa trước khi xác nhận.",
      });
      return;
    }
    setIsConfirmOpen(true);
  }

  function handleConfirmVote() {
    setIsConfirmOpen(false);
    setVoteFeedback({
      tone: "success",
      message: `Đã ghi nhận mô phỏng bình chọn cho ${selectedContestant?.fullName ?? "thí sinh"} (${selectedContestant?.sbd ?? ""}) trên giao diện Preview. Chưa lưu dữ liệu thật.`,
    });
  }

  const statuses: VotingStatus[] = ["not_open", "open", "closed"];

  return (
    <>
      <VotingRoundBanner config={config} activeStatus={statusMode} />

      <div className="ml-voting-controls">
        <span className="ml-form-field__label">
          Chế độ xem trước trạng thái đợt bình chọn (UI Preview):
        </span>
        <div
          className="ml-portal-switcher"
          role="group"
          aria-label="Chuyển trạng thái bình chọn minh họa"
        >
          {statuses.map((key) => (
            <button
              key={key}
              type="button"
              className={`ml-portal-switcher__btn ${
                statusMode === key ? "ml-portal-switcher__btn--active" : ""
              }`}
              onClick={() => {
                setStatusMode(key);
                setSelectedContestant(null);
                setVoteFeedback(null);
              }}
            >
              {config.statusLabels[key]}
            </button>
          ))}
        </div>
      </div>

      <FormMessage tone="info" message={config.previewDisclaimer} />

      <div className="ml-filter-bar" role="search" aria-label="Tìm thí sinh bình chọn">
        <div className="ml-filter-bar__field">
          <label htmlFor="vote-search" className="ml-filter-bar__label">
            Tìm theo tên hoặc SBD
          </label>
          <input
            id="vote-search"
            type="search"
            className="ml-filter-bar__input"
            placeholder="Nhập tên hoặc SBD..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        <div className="ml-filter-bar__field">
          <label htmlFor="vote-round" className="ml-filter-bar__label">
            Lọc vòng thi
          </label>
          <select
            id="vote-round"
            className="ml-filter-bar__select"
            value={round}
            onChange={(event) =>
              setRound(event.target.value as CompetitionRoundFilter)
            }
          >
            {roundOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {statusMode !== "open" ? (
        <div className="ml-empty-panel" role="status">
          <h3 className="ml-empty-panel__title">
            {config.statusLabels[statusMode]}
          </h3>
          <p className="ml-empty-panel__desc">
            {statusMode === "not_open"
              ? "Cổng bình chọn chưa được Ban Tổ Chức mở chính thức. Bạn có thể chọn trạng thái 'Đang mở (UI Preview)' ở thanh phía trên để xem trước luồng thao tác."
              : "Đợt bình chọn đã kết thúc theo cấu hình minh họa."}
          </p>
        </div>
      ) : (
        <div className="ml-voting-workspace">
          <div>
            <div className="ml-directory-grid">
              {visibleContestants.map((contestant) => (
                <div key={contestant.id} className="ml-portal-fields">
                  <ContestantCard
                    contestant={contestant}
                    votingStatus={statusMode}
                    votingUiReady
                  />
                  <Button
                    variant={
                      selectedContestant?.id === contestant.id
                        ? "primary"
                        : "secondary"
                    }
                    size="sm"
                    tone="on-light"
                    onClick={() => handleSelectForVote(contestant)}
                  >
                    {selectedContestant?.id === contestant.id
                      ? "Đang chọn để bình chọn"
                      : `Chọn ${contestant.sbd}`}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <aside className="ml-voting-panel" aria-label="Xác thực và xác nhận bình chọn">
            <h3 className="ml-voting-panel__title">
              Hồ sơ & Xác thực bình chọn (UI Preview)
            </h3>

            {voteFeedback ? (
              <FormMessage
                tone={voteFeedback.tone}
                message={voteFeedback.message}
              />
            ) : null}

            {selectedContestant ? (
              <>
                <ImagePlaceholder
                  aspectRatio="4/3"
                  label={`${selectedContestant.fullName} (${selectedContestant.sbd})`}
                  tone="on-light"
                />
                <p className="ml-policy-card__desc">
                  <strong>{selectedContestant.fullName}</strong> —{" "}
                  {selectedContestant.sbd}
                </p>
                <p className="ml-form-field__hint">{selectedContestant.bio}</p>
              </>
            ) : (
              <p className="ml-form-field__hint">
                Bước 1–2: Chọn một thí sinh từ danh sách bên cạnh để xem hồ sơ
                tóm tắt và tiếp tục.
              </p>
            )}

            <FormField
              id="vote-verify-input"
              label="Bước 3: Xác thực người bình chọn (Chờ BTC chốt phương thức)"
              hint="Không áp đặt OTP cố định khi Ban Tổ Chức chưa chốt quy chế."
            >
              <Input
                id="vote-verify-input"
                placeholder="Thông tin xác thực (UI Preview)"
                value={verifyInput}
                onChange={(event) => {
                  setVerifyInput(event.target.value);
                  setIsVerifiedPreview(event.target.value.trim().length > 0);
                }}
              />
            </FormField>

            <div className="ml-captcha-slot" aria-label="Vị trí tích hợp CAPTCHA">
              {config.captchaPlaceholderLabel}
            </div>

            <Button
              variant="primary"
              size="md"
              tone="on-light"
              fullWidth
              disabled={!selectedContestant}
              onClick={handleOpenConfirm}
            >
              Bước 4: Bình chọn (Preview)
            </Button>
          </aside>
        </div>
      )}

      <VotingConfirmDialog
        isOpen={isConfirmOpen}
        contestant={selectedContestant}
        onCancel={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirmVote}
      />
    </>
  );
}
