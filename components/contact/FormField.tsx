import type { ReactNode } from "react";

type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
};

export function FormField({
  id,
  label,
  error,
  optional = false,
  children,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 flex items-baseline justify-between gap-3 text-sm leading-[1.5] font-medium text-text"
      >
        <span>{label}</span>
        {optional ? (
          <span className="font-mono text-[11px] font-normal tracking-[0.04em] text-text-muted">
            opsional
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-[13px] leading-[1.5] text-danger"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
