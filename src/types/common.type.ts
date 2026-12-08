import type { ButtonHTMLAttributes, ReactNode } from "react";

export type SurfaceTone = "on-dark" | "on-light";

export type ContainerSize = "default" | "large";

export type ContainerElement =
  | "div"
  | "section"
  | "main"
  | "header"
  | "footer"
  | "article"
  | "nav";

export interface ContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  as?: ContainerElement;
  className?: string;
  id?: string;
}

export type ButtonVariant = "primary" | "secondary" | "tertiary";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  tone?: SurfaceTone;
  href?: string;
  external?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
}

export type SectionAlign = "left" | "center" | "right";

export type SectionHeadingTag = "h1" | "h2" | "h3";

export interface SectionTitleProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: SectionAlign;
  headingAs?: SectionHeadingTag;
  tone?: SurfaceTone;
  className?: string;
  id?: string;
}

export type AspectRatioPreset =
  | "16/9"
  | "4/3"
  | "3/2"
  | "1/1"
  | "3/4"
  | "4/5"
  | "21/9";

export interface ImagePlaceholderProps {
  aspectRatio?: AspectRatioPreset | (string & {});
  label: string;
  tone?: SurfaceTone;
  className?: string;
}
