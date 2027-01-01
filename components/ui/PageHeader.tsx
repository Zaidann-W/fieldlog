import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description?: string;
  meta?: string;
  children?: ReactNode;
  className?: string;
};

export function PageHeader({
  title,
  description,
  meta,
  children,
  className = "",
}: PageHeaderProps) {
  return (
    <header
      className={`border-b border-border pt-10 pb-8 min-[900px]:pt-14 min-[900px]:pb-10 ${className}`}
    >
      <h1 className="header-title text-[clamp(2.25rem,4.6vw,3.375rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-text">
        {title}
      </h1>
      {description ? (
        <p className="header-desc mt-4 max-w-[60ch] text-base leading-[1.7] text-text-secondary">
          {description}
        </p>
      ) : null}
      {meta ? (
        <p className="header-meta mt-4 font-mono text-xs leading-[1.6] tracking-[0.06em] text-text-muted uppercase">
          {meta}
        </p>
      ) : null}
      {children ? <div className="header-meta mt-6">{children}</div> : null}
    </header>
  );
}
