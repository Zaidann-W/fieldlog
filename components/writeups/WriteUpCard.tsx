import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Tag } from "@/components/ui/Tag";
import { categoryLabel, formatDate } from "@/lib/utils";
import type { WriteUpMeta } from "@/types/content";

type WriteUpCardProps = {
  item: WriteUpMeta;
  featured?: boolean;
  headingLevel?: "h2" | "h3";
  className?: string;
};

export function WriteUpCard({
  item,
  featured = false,
  headingLevel = "h2",
  className = "",
}: WriteUpCardProps) {
  const Heading = headingLevel;

  return (
    <Link
      href={`/write-ups/${item.slug}`}
      className={`group block h-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
        featured ? "min-[900px]:col-span-2" : ""
      } ${className}`}
    >
      <article
        className={`flex h-full flex-col rounded-lg border p-5 transition-[border-color,background-color] duration-200 min-[640px]:p-6 ${
          featured
            ? "border-accent-dim bg-surface-2 hover:border-accent"
            : "border-border bg-surface hover:border-accent-dim hover:bg-surface-2"
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] leading-[1.5] tracking-[0.04em] text-text-muted uppercase">
          <span className="text-accent">{categoryLabel(item.category)}</span>
          <span aria-hidden="true" className="text-border-strong">
            /
          </span>
          <time dateTime={item.date}>{formatDate(item.date)}</time>
          <span aria-hidden="true" className="text-border-strong">
            /
          </span>
          <span>{item.readingTime} mnt baca</span>
          {featured ? (
            <span className="ml-auto rounded-sm border border-accent-dim px-1.5 py-0.5 text-[10px] tracking-[0.08em] text-accent">
              Unggulan
            </span>
          ) : null}
        </div>

        <Heading
          className={`font-semibold tracking-[-0.02em] text-text transition-colors duration-150 group-hover:text-accent ${
            featured
              ? "max-w-[24ch] text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.18]"
              : "text-[1.3rem] leading-[1.3]"
          }`}
        >
          {item.title}
        </Heading>

        <p
          className={`mt-3 text-[14.5px] leading-[1.65] text-text-secondary ${
            featured ? "max-w-[62ch] min-[900px]:text-[15.5px]" : "line-clamp-3"
          }`}
        >
          {item.description}
        </p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {item.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-text-muted transition-[color,transform] duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent"
          />
        </div>
      </article>
    </Link>
  );
}
