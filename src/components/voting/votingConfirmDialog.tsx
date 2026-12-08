"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/src/components/common";
import type { ContestantProfile } from "@/src/types/contestant.type";

interface VotingConfirmDialogProps {
  isOpen: boolean;
  contestant: ContestantProfile | null;
  onCancel: () => void;
  onConfirm: () => void;
}

/**
 * Accessible modal confirmation dialog for the preview voting flow.
 */
export function VotingConfirmDialog({
  isOpen,
  contestant,
  onCancel,
  onConfirm,
}: VotingConfirmDialogProps) {
  const cancelBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    cancelBtnRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onCancel();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen || !contestant) {
    return null;
  }

  return (
    <div
      className="ml-dialog-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onCancel();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="vote-confirm-title"
        className="ml-dialog"
      >
        <h2 id="vote-confirm-title" className="ml-dialog__title">
          Xác nhận bình chọn (UI Preview)
        </h2>
        <p className="ml-dialog__desc">
          Bạn đang mô phỏng thao tác bình chọn miễn phí cho{" "}
          <strong>{contestant.fullName}</strong> ({contestant.sbd}). Thao tác
          này chỉ chạy ở giao diện cục bộ và không lưu kết quả thật.
        </p>

        <div className="ml-dialog__actions">
          <Button
            variant="secondary"
            size="sm"
            tone="on-light"
            onClick={onCancel}
          >
            Hủy
          </Button>
          <Button
            variant="primary"
            size="sm"
            tone="on-light"
            onClick={onConfirm}
          >
            Xác nhận bình chọn
          </Button>
        </div>
      </div>
    </div>
  );
}
