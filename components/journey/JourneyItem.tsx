import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Tag } from "@/components/ui/Tag";
import { formatMonth } from "@/lib/utils";
import type { JourneyCategory, JourneyEntry } from "@/types/content";

const categoryLabels: Record<JourneyCategory, string> = {
  course: "Kursus",
  lab: "Lab",
  ctf: "CTF",
  competition: "Kompetisi",
  project: "Project",
  seminar: "Seminar",
};

type JourneyItemProps = {
  item: JourneyEntry;
  writeUpTitles?: Record<string, string>;
};

function formatPeriod(item: JourneyEntry) {
  if (item.endDate && item.endDate !== item.startDate) {
    return `${formatMonth(item.startDate)} – ${formatMonth(item.endDate)}`;
  }

  if (item.status === "in-progress") {
    return `Sejak ${formatMonth(item.startDate)}`;
  }

  return formatMonth(item.startDate);
}

export function JourneyItem({ item, writeUpTitles = {} }: JourneyItemProps) {
  return (
    <article>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] leading-[1.5] tracking-[0.05em] text-text-muted uppercase">
        <span className="text-accent">{categoryLabels[item.category]}</span>
        <span aria-hidden="true" className="text-border-strong">
          /
        </span>
        <time dateTime={item.startDate}>{formatPeriod(item)}</time>
        <span aria-hidden="true" className="text-border-strong">
          /
        </span>
        <Badge status={item.status} />
      </div>

      {item.provider ? (
        <p className="mt-2 font-mono text-xs leading-[1.6] text-text-muted">
          {item.provider}
        </p>
      ) : null}

      <h3 className="mt-2.5 text-[clamp(1.125rem,2vw,1.25rem)] leading-[1.35] font-medium tracking-[-0.015em] text-text">
        {item.title}
      </h3>

      <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.68] text-text-secondary">
        {item.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
        {item.skills.map((skill) => (
          <Tag key={skill} label={skill} />
        ))}
      </div>

      {item.relatedWriteUps?.length || item.link ? (
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs leading-[1.6]">
          {item.relatedWriteUps?.map((slug) => (
            <Link
              key={slug}
              href={`/write-ups/${slug}`}
              className="group inline-flex min-h-11 items-center gap-1.5 text-text-muted transition-colors duration-150 hover:text-accent min-[640px]:min-h-0"
            >
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                aria-hidden="true"
              />
              write-up: {writeUpTitles[slug] ?? slug}
            </Link>
          ))}
          {item.link ? (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-1.5 text-text-muted transition-colors duration-150 hover:text-accent min-[640px]:min-h-0"
            >
              Buka sumber
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
