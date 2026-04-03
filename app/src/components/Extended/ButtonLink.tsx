import type { ReactNode } from "react";
import { Link, type LinkProps } from "react-router";

interface LinkBtnProps extends LinkProps {
  children?: ReactNode;
  className?: string;
  variant?: "fill" | "outline";
  color?: "primary" | "accent";
  icon?: boolean;
  disabled?: boolean;
}

export default function ButtonLink({
  to,
  children,
  className,
  variant = "fill",
  color = "primary",
  icon = true,
  disabled = false,
  ...rest
}: LinkBtnProps) {
  const accent =
    variant === "fill"
      ? "bg-accent hover:bg-accent-dark border-accent-dark text-white"
      : "text-accent border-accent hover:bg-accent-dark hover:text-white";
  const primary =
    variant === "fill"
      ? "bg-primary hover:bg-primary-dark border-primary-dark text-white"
      : "text-primary border-primary hover:bg-primary-dark hover:text-white";

  const fill = `flex gap-2 items-center justify-center w-fit border shadow-lg duration-300
  ${color === "primary" ? primary : accent}`;

  return (
    <Link
      to={disabled ? "#" : to}
      {...rest}
      aria-disabled={disabled}
      className={`group/link flex items-center w-fit ${
        disabled ? "opacity-50 pointer-events-none cursor-not-allowed" : ""
      } ${className || ""}`}
    >
      <span
        className={`
    py-2 px-5 h-10 text-sm shrink-0 ${fill}
    ${disabled ? "opacity-50 pointer-events-none" : ""}
  `}
      >
        {children}
      </span>
    </Link>
  );
}
