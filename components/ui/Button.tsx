import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2 } from "lucide-react";

export type ButtonVariant = "accent" | "ink" | "outline" | "text";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-[7px] font-sans font-medium transition-[color,background-color,border-color,transform] duration-150 active:translate-y-px disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  accent:
    "h-[46px] bg-accent px-[22px] text-[14.5px] font-semibold text-on-accent hover:bg-accent-hover",
  ink: "h-[46px] bg-on-accent px-[22px] text-[14.5px] font-semibold text-accent hover:bg-[#142a09]",
  outline:
    "h-[46px] border border-border-strong px-[22px] text-[14.5px] text-text hover:border-accent-dim hover:text-accent",
  text: "h-[46px] px-0 text-[14.5px] text-text-secondary hover:text-accent",
};

export function buttonClass(variant: ButtonVariant = "accent", className = "") {
  return `${base} ${variants[variant]} ${className}`;
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  loading?: boolean;
  children: ReactNode;
};

export function Button({
  variant = "accent",
  loading = false,
  className = "",
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonClass(variant, className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader2
          className="h-4 w-4 animate-spin"
          aria-hidden="true"
        />
      ) : null}
      {children}
    </button>
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
  children: ReactNode;
  "aria-label"?: string;
};

export function ButtonLink({
  href,
  variant = "accent",
  className = "",
  external = false,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = buttonClass(variant, className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
