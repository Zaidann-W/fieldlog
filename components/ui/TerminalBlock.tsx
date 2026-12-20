type TerminalLine = {
  prompt?: string;
  text: string;
  tone?: "default" | "muted" | "accent" | "warning" | "danger";
};

type TerminalBlockProps = {
  title?: string;
  lines: TerminalLine[];
  className?: string;
};

const toneClass = {
  default: "text-text",
  muted: "text-text-muted",
  accent: "text-accent",
  warning: "text-warning",
  danger: "text-danger",
} as const;

export function TerminalBlock({
  title,
  lines,
  className = "",
}: TerminalBlockProps) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-border bg-code-bg ${className}`}
    >
      {title ? (
        <div className="border-b border-border bg-surface-2 px-4 py-2.5 font-mono text-[11.5px] leading-[1.5] text-text-muted">
          {title}
        </div>
      ) : null}
      <pre className="overflow-x-auto p-[18px] font-mono text-[13.5px] leading-[1.75] whitespace-pre-wrap">
        <code>
          {lines.map((line, index) => (
            <span key={index} className="block">
              {line.prompt ? (
                <span className="text-accent-dim">{line.prompt} </span>
              ) : null}
              <span className={toneClass[line.tone ?? "default"]}>
                {line.text}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
