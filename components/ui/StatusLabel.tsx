type StatusLabelProps = {
  tone?: "accent" | "warning" | "muted";
  children: React.ReactNode;
};

const dotTone = {
  accent: "bg-accent",
  warning: "bg-warning",
  muted: "bg-text-muted",
} as const;

const textTone = {
  accent: "text-accent",
  warning: "text-warning",
  muted: "text-text-muted",
} as const;

export function StatusLabel({ tone = "accent", children }: StatusLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[11.5px] leading-[1.5] tracking-[0.05em] uppercase ${textTone[tone]}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-[5px] w-[5px] rounded-full ${dotTone[tone]}`}
      />
      {children}
    </span>
  );
}
