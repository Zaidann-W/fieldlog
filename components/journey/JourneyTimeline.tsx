import type { CSSProperties } from "react";
import { JourneyItem } from "@/components/journey/JourneyItem";
import type { JourneyEntry } from "@/types/content";

type JourneyTimelineProps = {
  items: JourneyEntry[];
  writeUpTitles: Record<string, string>;
};

export function JourneyTimeline({
  items,
  writeUpTitles,
}: JourneyTimelineProps) {
  const grouped = new Map<string, JourneyEntry[]>();

  for (const item of items) {
    const year = item.startDate.slice(0, 4);
    grouped.set(year, [...(grouped.get(year) ?? []), item]);
  }

  const years = Array.from(grouped.entries()).sort(([a], [b]) =>
    b.localeCompare(a),
  );

  return (
    <div className="max-w-[720px]">
      {years.map(([year, entries]) => (
        <section
          key={year}
          aria-labelledby={`tahun-${year}`}
          className="mb-12 last:mb-0"
        >
          <h2
            id={`tahun-${year}`}
            data-reveal
            className="mb-6 flex items-baseline gap-3 text-[clamp(1.5rem,2.4vw,1.875rem)] leading-none font-semibold tracking-[-0.025em] text-text"
          >
            {year}
            <span className="font-mono text-[11px] leading-none font-normal tracking-[0.06em] text-text-muted uppercase">
              {entries.length} entri
            </span>
          </h2>

          <ol className="ml-[3px] border-l border-border pl-5 min-[900px]:pl-7">
            {entries.map((item, index) => (
              <li
                key={item.id}
                data-reveal
                style={{ "--reveal-i": index } as CSSProperties}
                className="relative pb-9 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-[7px] left-[-24px] h-[7px] w-[7px] rounded-full ring-4 ring-bg min-[900px]:left-[-32px] ${
                    item.status === "completed" ? "bg-accent" : "bg-warning"
                  }`}
                />
                <JourneyItem item={item} writeUpTitles={writeUpTitles} />
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
