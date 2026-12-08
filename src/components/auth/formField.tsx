import type { FormFieldProps } from "@/src/types/auth.type";
import "@/src/css/auth/authForm.css";

/**
 * Accessible form field wrapper linking label, optional hint, and validation error.
 */
export function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  children,
}: FormFieldProps) {
  return (
    <div className="ml-form-field">
      <label htmlFor={id} className="ml-form-field__label">
        {label}
        {required ? (
          <span className="ml-form-field__required" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      {children}

      {hint && !error ? (
        <p id={`${id}-hint`} className="ml-form-field__hint">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={`${id}-error`} className="ml-form-field__error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
