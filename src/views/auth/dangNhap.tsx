"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AuthShell,
  FormField,
  FormMessage,
  Input,
  PasswordInput,
} from "@/src/components/auth";
import { Button } from "@/src/components/common";
import { authSeed } from "@/src/data/seeds/auth.seed";

interface LoginErrors {
  identifier?: string;
  password?: string;
}

/**
 * Login view with local UI validation and preview-only state transitions.
 */
export function DangNhap() {
  const copy = authSeed.login;
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    tone: "info" | "error" | "success";
    text: string;
  } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: LoginErrors = {};

    if (!identifier.trim()) {
      nextErrors.identifier = "Vui lòng nhập email hoặc số điện thoại.";
    }
    if (password.length < 8) {
      nextErrors.password = "Mật khẩu cần tối thiểu 8 ký tự.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage({
        tone: "error",
        text: "Vui lòng kiểm tra lại thông tin đăng nhập.",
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
          id="login-identifier"
          label="Email hoặc Số điện thoại"
          required
          error={errors.identifier}
        >
          <Input
            id="login-identifier"
            name="identifier"
            autoComplete="username"
            placeholder="name@example.com"
            value={identifier}
            disabled={isLoading}
            hasError={Boolean(errors.identifier)}
            aria-describedby={
              errors.identifier ? "login-identifier-error" : undefined
            }
            onChange={(event) => setIdentifier(event.target.value)}
          />
        </FormField>

        <FormField
          id="login-password"
          label="Mật khẩu"
          required
          error={errors.password}
        >
          <PasswordInput
            id="login-password"
            name="password"
            autoComplete="current-password"
            placeholder="Nhập mật khẩu"
            value={password}
            disabled={isLoading}
            hasError={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "login-password-error" : undefined
            }
            onChange={(event) => setPassword(event.target.value)}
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
          <Link href="/quen-mat-khau" className="ml-auth-link">
            Quên mật khẩu?
          </Link>
          <Link href="/dang-ky" className="ml-auth-link">
            Đăng ký tài khoản mới
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
