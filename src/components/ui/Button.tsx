import { Link } from "react-router-dom";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  fullWidth?: boolean;
  to?: string;
  variant?: "primary" | "secondary" | "text";
};

const variantClasses = {
  primary:
    "border-[#111111] bg-[#111111] text-[#f5f5f2] hover:border-[#333333] hover:bg-[#333333] active:border-[#333333] active:bg-[#333333] active:text-[#f5f5f2]",
  secondary:
    "border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background active:bg-foreground active:text-background",
  text: "border-transparent bg-transparent text-foreground hover:text-accent-hover active:text-accent-hover",
};

export function Button({
  children,
  className = "",
  fullWidth = false,
  to,
  variant = "primary",
  ...props
}: ButtonProps) {
  const classes = [
    "inline-flex min-h-11 items-center justify-center rounded-[3px] border px-5 py-2.5 text-sm font-semibold transition-colors",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
    fullWidth ? "w-full" : "",
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (to) {
    return (
      <Link className={classes} to={to}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
