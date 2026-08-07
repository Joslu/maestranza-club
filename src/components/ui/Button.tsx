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
    "border-foreground bg-foreground text-background hover:border-accent-hover hover:bg-accent-hover active:border-accent-hover active:bg-accent-hover active:text-background",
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
