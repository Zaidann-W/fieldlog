type BadgeProps = {
  status: "completed" | "in-progress";
  label?: string;
};

export function Badge({ status, label }: BadgeProps) {
  const text =
    label ?? (status === "completed" ? "Selesai" : "Berlangsung");

  return (
    <span className="inline-flex items-baseline gap-1 font-mono text-[10.5px] leading-none tracking-[0.06em] uppercase">
      <span aria-hidden="true" className="text-text-muted">
        [
      </span>
      <span className={status === "completed" ? "text-accent" : "text-warning"}>
        {text}
      </span>
      <span aria-hidden="true" className="text-text-muted">
        ]
      </span>
    </span>
  );
}
