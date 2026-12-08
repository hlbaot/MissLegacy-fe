import Link from "next/link";
import type { ButtonProps } from "@/src/types/common.type";
import "@/src/css/common/button.css";

/**
 * Reusable action button supporting primary gold, secondary outline, and tertiary text variants.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  tone = "on-dark",
  href,
  external = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className,
  type = "button",
  disabled = false,
  ...rest
}: ButtonProps) {
  const classes = [
    "ml-button",
    `ml-button--${variant}`,
    `ml-button--${size}`,
    `ml-button--${tone}`,
    fullWidth ? "ml-button--full" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {leftIcon ? <span className="ml-button__icon">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="ml-button__icon">{rightIcon}</span> : null}
    </>
  );

  if (href && !disabled) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      className={classes}
      {...rest}
    >
      {content}
    </button>
  );
}
