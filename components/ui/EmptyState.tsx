import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-surface/50 px-6 py-14 text-center ${className}`}
    >
      <span className="mb-4 grid h-11 w-11 place-items-center rounded-md border border-border-strong bg-surface text-text-muted">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h2 className="text-xl leading-snug font-medium tracking-[-0.015em] text-text">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-[46ch] text-sm leading-[1.65] text-text-secondary">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
