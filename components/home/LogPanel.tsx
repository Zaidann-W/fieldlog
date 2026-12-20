import type { JourneyEntry } from "@/types/content";

type LogPanelProps = {
  name: string;
  role: string;
  entries: JourneyEntry[];
  date: string;
  time: string;
};

function initials(name: string) {
  const words = name
    .replace(/[[\]<>]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function LogPanel({ name, role, entries, date, time }: LogPanelProps) {
  return (
    <aside
      aria-label="Ringkasan sesi terakhir"
      className="home-log-panel relative overflow-hidden rounded-[10px] border border-border bg-surface shadow-[0_1px_0_rgb(255_255_255/0.03),0_24px_48px_-28px_rgb(0_0_0/0.7)]"
    >
      <div className="flex justify-between gap-4 border-b border-border bg-surface-2 px-[18px] py-[11px] font-mono text-[11.5px] leading-[1.4] text-text-muted">
        <span className="text-text-secondary">~/session/{date}</span>
        <span>tty0 · {time}</span>
      </div>

      <div className="px-[18px] pt-[22px] pb-[7px] font-mono text-[13px] leading-[1.65]">
        <p className="text-accent">
          <span className="text-accent-dim">$ </span>whoami
        </p>
        <div className="grid gap-[3px] py-2 pb-4">
          <strong className="font-sans text-[15px] leading-[1.5] font-medium tracking-[-0.01em] text-text">
            {name}
          </strong>
          <span className="text-[12.5px] text-text-secondary">
            {role} · Kelas 11 RPL
          </span>
        </div>

        <p className="text-accent">
          <span className="text-accent-dim">$ </span>tail -n 2 journal.log
        </p>
        <div className="grid gap-1.5 pt-1.5 pb-3.5">
          {entries.length > 0 ? (
            entries.map((entry) => (
              <div
                key={entry.id}
                className="grid grid-cols-[58px_minmax(0,1fr)_auto] items-baseline gap-2.5 text-xs"
              >
                <span className="text-text-muted">{entry.startDate}</span>
                <span className="truncate text-text-secondary">
                  {entry.title}
                </span>
                <span
                  className={
                    entry.status === "completed"
                      ? "text-[11px] text-accent"
                      : "text-[11px] text-warning"
                  }
                >
                  {entry.status === "completed" ? "selesai" : "berlangsung"}
                </span>
              </div>
            ))
          ) : (
            <span className="text-xs text-text-muted">
              belum ada catatan
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3.5 border-t border-border bg-surface-2 px-[18px] py-3.5">
        <span
          aria-hidden="true"
          className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-md border border-border-strong bg-bg font-mono text-base leading-none font-semibold tracking-[-0.02em] text-accent"
        >
          {initials(name)}
        </span>
        <div className="grid gap-0.5">
          <b className="font-mono text-[11px] leading-[1.5] font-medium tracking-[0.06em] text-text-muted uppercase">
            Avatar
          </b>
          <span className="text-xs text-text-secondary">
            monogram · inisial nama
          </span>
        </div>
      </div>
    </aside>
  );
}
