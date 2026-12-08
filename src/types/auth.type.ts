import type { InputHTMLAttributes, ReactNode } from "react";

export type FormMessageTone = "info" | "error" | "success";

export interface AuthScreenCopy {
  eyebrow: string;
  title: string;
  description: string;
  submitLabel: string;
  submittingLabel: string;
  previewSuccessMessage: string;
}

export interface AuthBrandPanelData {
  logoSrc: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  title: string;
  tagline: string;
  highlights: string[];
  previewDisclaimer: string;
}

export interface AuthSeedData {
  brandPanel: AuthBrandPanelData;
  login: AuthScreenCopy;
  register: AuthScreenCopy;
  verify: AuthScreenCopy & {
    methodNotice: string;
    channelOptions: Array<{
      id: string;
      label: string;
    }>;
  };
  forgotPassword: AuthScreenCopy;
  resetPassword: AuthScreenCopy;
}

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
  hasError?: boolean;
  className?: string;
}

export interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "className"> {
  hasError?: boolean;
  className?: string;
}

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}

export interface FormMessageProps {
  tone: FormMessageTone;
  message: string;
}
