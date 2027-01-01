import type { CSSProperties } from "react";
import { Avatar } from "@/components/ui/Avatar";
import type { JourneyEntry } from "@/types/content";

type LogPanelProps = {
  name: string;
  role: string;
  entries: JourneyEntry[];
  date: string;
  time: string;
};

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
        <p
          className="log-line text-accent"
          style={{ "--log-i": 0 } as CSSProperties}
        >
          <span className="text-accent/80">$ </span>whoami
        </p>
        <div
          className="log-line grid gap-[3px] py-2 pb-4"
          style={{ "--log-i": 1 } as CSSProperties}
        >
          <strong className="font-sans text-[15px] leading-[1.5] font-medium tracking-[-0.01em] text-text">
            {name}
          </strong>
          <span className="text-[12.5px] text-text-secondary">
            {role} · Kelas 11 RPL
          </span>
        </div>

        <p
          className="log-line text-accent"
          style={{ "--log-i": 2 } as CSSProperties}
        >
          <span className="text-accent/80">$ </span>tail -n 2 journal.log
        </p>
        <div className="grid gap-1.5 pt-1.5 pb-3.5">
          {entries.length > 0 ? (
            entries.map((entry, index) => (
              <div
                key={entry.id}
                className="log-line grid grid-cols-[58px_minmax(0,1fr)_auto] items-baseline gap-2.5 text-xs"
                style={{ "--log-i": 3 + index } as CSSProperties}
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
            <span
              className="log-line text-xs text-text-muted"
              style={{ "--log-i": 3 } as CSSProperties}
            >
              belum ada catatan
            </span>
          )}
        </div>
        <p
          className="log-line pt-1 text-accent"
          style={
            {
              "--log-i": 3 + Math.max(entries.length, 1),
            } as CSSProperties
          }
          aria-hidden="true"
        >
          <span className="text-accent/80">$ </span>
          <span className="log-cursor" />
        </p>
      </div>

      <div className="flex items-center gap-3.5 border-t border-border bg-surface-2 px-[18px] py-3.5">
        <Avatar name={name} src="/avatar.webp" size="md" />
        <b className="font-mono text-[11px] leading-[1.5] font-medium tracking-[0.06em] text-text-muted uppercase">
          ~/stellar
        </b>
      </div>
    </aside>
  );
}
