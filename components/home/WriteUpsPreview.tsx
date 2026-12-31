import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { categoryLabel } from "@/lib/utils";
import type { WriteUpMeta } from "@/types/content";

type WriteUpsPreviewProps = {
  items: WriteUpMeta[];
  total: number;
};

export function WriteUpsPreview({ items, total }: WriteUpsPreviewProps) {
  return (
    <section
      id="catatan-belajar"
      aria-labelledby="catatan-belajar-heading"
      className="border-t border-border py-16 min-[900px]:py-[88px]"
    >
      <SectionHeading
        id="catatan-belajar-heading"
        index="(03)"
        title="Catatan belajar"
        description="Proses, keputusan, dan pelajaran dari lab serta CTF. Yang gagal ikut dicatat."
        action={{ label: `semua write-up (${total})`, href: "/write-ups" }}
      />

      {items.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="Belum ada write-up"
          description="Catatan belajar akan muncul di sini setelah dipublikasikan."
        />
      ) : (
        <ul className="border-t border-border">
          {items.map((item, index) => (
            <li
              key={item.slug}
              data-reveal
              style={{ "--reveal-i": index } as CSSProperties}
            >
              <Link
                href={`/write-ups/${item.slug}`}
                className="row-accent group grid grid-cols-[minmax(0,1fr)_18px] items-start gap-x-3 gap-y-2 border-b border-border py-[22px] transition-colors duration-200 hover:bg-[linear-gradient(90deg,transparent,var(--color-accent-soft)_12%,transparent_90%)] min-[640px]:grid-cols-[104px_minmax(0,1fr)_20px] min-[640px]:gap-x-5 min-[1080px]:grid-cols-[118px_minmax(0,1fr)_minmax(0,190px)_22px] min-[1080px]:gap-x-6"
              >
                <div className="col-start-1 row-start-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs leading-[1.5] text-text-muted min-[640px]:flex-col min-[640px]:items-start min-[640px]:gap-1">
                  <span>{item.date}</span>
                  <span className="text-[11px] tracking-[0.08em] text-accent uppercase">
                    {categoryLabel(item.category)}
                  </span>
                  <span>{item.readingTime} mnt baca</span>
                </div>

                <div className="col-start-1 row-start-2 min-[640px]:col-start-2 min-[640px]:row-start-1">
                  <h3 className="text-[21px] leading-[1.3] font-medium tracking-[-0.02em] text-text transition-colors duration-150 group-hover:text-accent min-[640px]:text-[23px]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-[58ch] text-[14.5px] leading-[1.65] text-text-secondary">
                    {item.description}
                  </p>
                </div>

                <div className="col-start-1 row-start-3 flex flex-wrap gap-x-3 gap-y-1.5 min-[640px]:col-start-2 min-[640px]:row-start-2 min-[640px]:pt-0 min-[1080px]:col-start-3 min-[1080px]:row-start-1 min-[1080px]:pt-[7px]">
                  {item.tags.map((tag) => (
                    <Tag key={tag} label={tag} />
                  ))}
                </div>

                <ArrowRight
                  className="col-start-2 row-start-1 mt-1 h-[18px] w-[18px] text-text-muted transition-[color,transform] duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent min-[640px]:col-start-3 min-[1080px]:col-start-4"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
