import type { FormMessageProps } from "@/src/types/auth.type";
import "@/src/css/auth/authForm.css";

/**
 * Status feedback banner for auth forms supporting info, error, and success states.
 */
export function FormMessage({ tone, message }: FormMessageProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={`ml-form-message ml-form-message--${tone}`}
    >
      {message}
    </div>
  );
}
