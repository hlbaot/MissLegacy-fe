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

interface RegisterErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  password?: string;
  confirmPassword?: string;
}

/**
 * Registration view with local UI validation and preview-only feedback.
 */
export function DangKy() {
  const copy = authSeed.register;
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    tone: "info" | "error" | "success";
    text: string;
  } | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: RegisterErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = "Vui lòng nhập họ và tên.";
    }
    if (!email.includes("@")) {
      nextErrors.email = "Vui lòng nhập địa chỉ email hợp lệ.";
    }
    if (phone.trim().length < 9) {
      nextErrors.phone = "Vui lòng nhập số điện thoại hợp lệ.";
    }
    if (password.length < 8) {
      nextErrors.password = "Mật khẩu cần tối thiểu 8 ký tự.";
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Mật khẩu xác nhận chưa trùng khớp.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage({
        tone: "error",
        text: "Vui lòng kiểm tra lại các trường thông tin bắt buộc.",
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
          id="reg-fullname"
          label="Họ và tên"
          required
          error={errors.fullName}
        >
          <Input
            id="reg-fullname"
            name="fullName"
            autoComplete="name"
            placeholder="Nguyễn Văn A"
            value={fullName}
            disabled={isLoading}
            hasError={Boolean(errors.fullName)}
            aria-describedby={
              errors.fullName ? "reg-fullname-error" : undefined
            }
            onChange={(event) => setFullName(event.target.value)}
          />
        </FormField>

        <FormField id="reg-email" label="Email" required error={errors.email}>
          <Input
            id="reg-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={email}
            disabled={isLoading}
            hasError={Boolean(errors.email)}
            aria-describedby={errors.email ? "reg-email-error" : undefined}
            onChange={(event) => setEmail(event.target.value)}
          />
        </FormField>

        <FormField
          id="reg-phone"
          label="Số điện thoại"
          required
          error={errors.phone}
        >
          <Input
            id="reg-phone"
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="09xxxxxxxx"
            value={phone}
            disabled={isLoading}
            hasError={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "reg-phone-error" : undefined}
            onChange={(event) => setPhone(event.target.value)}
          />
        </FormField>

        <FormField
          id="reg-password"
          label="Mật khẩu"
          required
          hint="Tối thiểu 8 ký tự."
          error={errors.password}
        >
          <PasswordInput
            id="reg-password"
            name="password"
            autoComplete="new-password"
            placeholder="Tạo mật khẩu"
            value={password}
            disabled={isLoading}
            hasError={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "reg-password-error" : "reg-password-hint"
            }
            onChange={(event) => setPassword(event.target.value)}
          />
        </FormField>

        <FormField
          id="reg-confirm-password"
          label="Xác nhận mật khẩu"
          required
          error={errors.confirmPassword}
        >
          <PasswordInput
            id="reg-confirm-password"
            name="confirmPassword"
            autoComplete="new-password"
            placeholder="Nhập lại mật khẩu"
            value={confirmPassword}
            disabled={isLoading}
            hasError={Boolean(errors.confirmPassword)}
            aria-describedby={
              errors.confirmPassword
                ? "reg-confirm-password-error"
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
            Đã có tài khoản? Đăng nhập
          </Link>
          <Link href="/xac-thuc-tai-khoan" className="ml-auth-link">
            Xác thực tài khoản
          </Link>
        </div>
      </form>
    </AuthShell>
  );
}
