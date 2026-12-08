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
 * Flexible account verification view avoiding hardcoded OTP business rules until finalized by BTC.
 */
export function XacThucTaiKhoan() {
  const copy = authSeed.verify;
  const [channel, setChannel] = useState(copy.channelOptions[0]?.id ?? "");
  const [tokenOrCode, setTokenOrCode] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    tone: "info" | "error" | "success";
    text: string;
  } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!tokenOrCode.trim()) {
      setError("Vui lòng nhập mã hoặc thông tin xác thực minh họa.");
      setStatusMessage({
        tone: "error",
        text: "Chưa có thông tin xác thực để kiểm tra.",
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
        <FormMessage tone="info" message={copy.methodNotice} />

        {statusMessage ? (
          <FormMessage tone={statusMessage.tone} message={statusMessage.text} />
        ) : null}

        <FormField id="verify-channel" label="Hình thức xác thực (Linh hoạt)">
          <select
            id="verify-channel"
            className="ml-input"
            value={channel}
            disabled={isLoading}
            onChange={(event) => setChannel(event.target.value)}
          >
            {copy.channelOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="verify-code"
          label="Thông tin / Mã xác thực"
          required
          hint="Cấu trúc mã xác thực sẽ tuân theo phương thức chính thức khi triển khai backend."
          error={error}
        >
          <Input
            id="verify-code"
            name="tokenOrCode"
            placeholder="Nhập mã hoặc liên kết xác thực"
            value={tokenOrCode}
            disabled={isLoading}
            hasError={Boolean(error)}
            aria-describedby={error ? "verify-code-error" : "verify-code-hint"}
            onChange={(event) => setTokenOrCode(event.target.value)}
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
          <Link href="/dang-ky" className="ml-auth-link">
            Đăng ký tài khoản
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
