import type { ContainerProps } from "@/src/types/common.type";
import "@/src/css/common/container.css";

/**
 * Shared layout container enforcing Miss Legacy max-width and responsive gutters.
 */
export function Container({
  children,
  size = "default",
  as: Component = "div",
  className,
  id,
}: ContainerProps) {
  const classes = [
    "ml-container",
    size === "large" ? "ml-container--large" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component id={id} className={classes}>
      {children}
    </Component>
  );
}
