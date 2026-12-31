import { Tag } from "@/components/ui/Tag";
import { categoryLabel, formatDate } from "@/lib/utils";
import type { WriteUpMeta } from "@/types/content";

type ArticleHeaderProps = {
  meta: WriteUpMeta;
};

export function ArticleHeader({ meta }: ArticleHeaderProps) {
  return (
    <header className="page-enter">
      <h1 className="max-w-[24ch] text-[clamp(2.125rem,4.6vw,3.375rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-text">
        {meta.title}
      </h1>

      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs leading-[1.6] text-text-muted">
        <span className="tracking-[0.06em] text-accent uppercase">
          {categoryLabel(meta.category)}
        </span>
        <span aria-hidden="true" className="text-border-strong">
          /
        </span>
        <time dateTime={meta.date}>{formatDate(meta.date)}</time>
        {meta.updated && meta.updated !== meta.date ? (
          <>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <span>
              Diperbarui{" "}
              <time dateTime={meta.updated}>{formatDate(meta.updated)}</time>
            </span>
          </>
        ) : null}
        <span aria-hidden="true" className="text-border-strong">
          /
        </span>
        <span>{meta.readingTime} mnt baca</span>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5">
        {meta.tags.map((tag) => (
          <Tag
            key={tag}
            label={tag}
            href={`/write-ups?tag=${encodeURIComponent(tag)}`}
          />
        ))}
      </div>
    </header>
  );
}
