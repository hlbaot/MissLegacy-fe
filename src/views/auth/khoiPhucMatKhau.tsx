"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AuthShell,
  FormField,
  FormMessage,
  PasswordInput,
} from "@/src/components/auth";
import { Button } from "@/src/components/common";
import { authSeed } from "@/src/data/seeds/auth.seed";

interface ResetErrors {
  password?: string;
  confirmPassword?: string;
}

/**
 * Password reset view with local UI validation and no client-side credential persistence.
 */
export function KhoiPhucMatKhau() {
  const copy = authSeed.resetPassword;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<ResetErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    tone: "info" | "error" | "success";
    text: string;
  } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: ResetErrors = {};

    if (password.length < 8) {
      nextErrors.password = "Mật khẩu mới cần tối thiểu 8 ký tự.";
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Mật khẩu xác nhận chưa trùng khớp.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage({
        tone: "error",
        text: "Vui lòng kiểm tra lại mật khẩu mới.",
      });
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);
    window.setTimeout(() => {
      setIsLoading(false);
      setStatusMessage({
        tone: "success",
        text: copy.previewSuccessMessage,
      });
    }, 350);
  }

  return (
    <AuthShell copy={copy}>
      <form className="ml-auth-form" onSubmit={handleSubmit} noValidate>
        {statusMessage ? (
          <FormMessage tone={statusMessage.tone} message={statusMessage.text} />
        ) : null}

        <FormField
          id="reset-password"
          label="Mật khẩu mới"
          required
          hint="Tối thiểu 8 ký tự."
          error={errors.password}
        >
          <PasswordInput
            id="reset-password"
            name="newPassword"
            autoComplete="new-password"
            placeholder="Nhập mật khẩu mới"
            value={password}
            disabled={isLoading}
            hasError={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "reset-password-error" : "reset-password-hint"
            }
            onChange={(event) => setPassword(event.target.value)}
          />
        </FormField>

        <FormField
          id="reset-confirm-password"
          label="Xác nhận mật khẩu mới"
          required
          error={errors.confirmPassword}
        >
          <PasswordInput
            id="reset-confirm-password"
            name="confirmNewPassword"
            autoComplete="new-password"
            placeholder="Nhập lại mật khẩu mới"
            value={confirmPassword}
            disabled={isLoading}
            hasError={Boolean(errors.confirmPassword)}
            aria-describedby={
              errors.confirmPassword
                ? "reset-confirm-password-error"
                : undefined
            }
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
        </FormField>

        <Button
          type="submit"
          variant="primary"
          size="md"
          tone="on-light"
          fullWidth
          disabled={isLoading}
        >
          {isLoading ? copy.submittingLabel : copy.submitLabel}
        </Button>

        <div className="ml-auth-links">
          <Link href="/dang-nhap" className="ml-auth-link">
            Quay lại Đăng nhập
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
