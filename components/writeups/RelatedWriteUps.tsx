import Link from "next/link";
import { WriteUpCard } from "@/components/writeups/WriteUpCard";
import type { WriteUpMeta } from "@/types/content";

type RelatedWriteUpsProps = {
  items: WriteUpMeta[];
};

export function RelatedWriteUps({ items }: RelatedWriteUpsProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="artikel-terkait"
      className="border-t border-border py-14"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <h2
          id="artikel-terkait"
          className="text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.18] font-semibold tracking-[-0.025em] text-text"
        >
          Artikel terkait
        </h2>
        <Link
          href="/write-ups"
          className="inline-flex items-center gap-1.5 font-mono text-xs leading-none text-text-secondary transition-colors duration-150 hover:text-accent"
        >
          semua write-up <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 min-[640px]:grid-cols-2 min-[1080px]:grid-cols-3">
        {items.map((item) => (
          <WriteUpCard key={item.slug} item={item} headingLevel="h3" />
        ))}
      </div>
    </section>
  );
}
