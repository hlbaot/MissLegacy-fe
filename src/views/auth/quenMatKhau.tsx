"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AuthShell,
  FormField,
  FormMessage,
  Input,
} from "@/src/components/auth";
import { Button } from "@/src/components/common";
import { authSeed } from "@/src/data/seeds/auth.seed";

/**
 * Forgot password view with local UI validation and preview-only feedback.
 */
export function QuenMatKhau() {
  const copy = authSeed.forgotPassword;
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    tone: "info" | "error" | "success";
    text: string;
  } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.includes("@")) {
      setError("Vui lòng nhập địa chỉ email hợp lệ.");
      setStatusMessage({
        tone: "error",
        text: "Địa chỉ email chưa đúng định dạng.",
      });
      return;
    }

    setError(undefined);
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
          id="forgot-email"
          label="Email đăng ký"
          required
          error={error}
        >
          <Input
            id="forgot-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            disabled={isLoading}
            hasError={Boolean(error)}
            aria-describedby={error ? "forgot-email-error" : undefined}
            onChange={(event) => setEmail(event.target.value)}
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
          <Link href="/khoi-phuc-mat-khau" className="ml-auth-link">
            Giao diện Khôi phục mật khẩu
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
