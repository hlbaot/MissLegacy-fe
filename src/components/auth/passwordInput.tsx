"use client";

import { useState } from "react";
import type { PasswordInputProps } from "@/src/types/auth.type";
import "@/src/css/auth/authForm.css";

/**
 * Reusable password input with an accessible visibility toggle button.
 */
export function PasswordInput({
  hasError = false,
  className,
  disabled,
  ...rest
}: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);

  const classes = [
    "ml-input",
    hasError ? "ml-input--error" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="ml-password-wrap">
      <input
        type={isVisible ? "text" : "password"}
        className={classes}
        aria-invalid={hasError || undefined}
        disabled={disabled}
        {...rest}
      />
      <button
        type="button"
        className="ml-password-toggle"
        aria-pressed={isVisible}
        aria-label={isVisible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
        disabled={disabled}
        onClick={() => setIsVisible((prev) => !prev)}
      >
        {isVisible ? "Ẩn" : "Hiện"}
      </button>
    </div>
  );
}
