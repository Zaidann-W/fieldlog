import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { WriteUpMeta } from "@/types/content";

type PostNavigationProps = {
  previous?: WriteUpMeta;
  next?: WriteUpMeta;
};

export function PostNavigation({ previous, next }: PostNavigationProps) {
  if (!previous && !next) return null;

  return (
    <nav
      aria-label="Artikel lain"
      className="mt-10 grid gap-8 border-t border-border pt-7 min-[640px]:grid-cols-2"
    >
      {previous ? (
        <Link
          href={`/write-ups/${previous.slug}`}
          className="group flex flex-col gap-2"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] leading-[1.5] tracking-[0.05em] text-text-muted uppercase">
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            Sebelumnya
          </span>
          <strong className="text-[17px] leading-[1.4] font-medium tracking-[-0.012em] text-text transition-colors duration-150 group-hover:text-accent">
            {previous.title}
          </strong>
        </Link>
      ) : null}

      {next ? (
        <Link
          href={`/write-ups/${next.slug}`}
          className="group flex flex-col gap-2 min-[640px]:col-start-2 min-[640px]:items-end min-[640px]:text-right"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] leading-[1.5] tracking-[0.05em] text-text-muted uppercase">
            Berikutnya
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </span>
          <strong className="text-[17px] leading-[1.4] font-medium tracking-[-0.012em] text-text transition-colors duration-150 group-hover:text-accent">
            {next.title}
          </strong>
        </Link>
      ) : null}
    </nav>
  );
}
