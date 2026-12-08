import type { InputProps } from "@/src/types/auth.type";
import "@/src/css/auth/authForm.css";

/**
 * Reusable accessible text input adhering to Miss Legacy form tokens.
 */
export function Input({
  hasError = false,
  className,
  ...rest
}: InputProps) {
  const classes = [
    "ml-input",
    hasError ? "ml-input--error" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <input
      className={classes}
      aria-invalid={hasError || undefined}
      {...rest}
    />
  );
}
