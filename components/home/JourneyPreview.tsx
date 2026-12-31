import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatMonth } from "@/lib/utils";
import type { JourneyEntry } from "@/types/content";

type JourneyPreviewProps = {
  items: JourneyEntry[];
  writeUpTitles: Record<string, string>;
};

export function JourneyPreview({ items, writeUpTitles }: JourneyPreviewProps) {
  return (
    <section
      aria-labelledby="journey-preview-heading"
      className="border-t border-border py-16 min-[900px]:py-[88px]"
    >
      <div className="grid gap-9 min-[900px]:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] min-[900px]:gap-11 min-[1080px]:gap-[72px]">
        <div data-reveal>
          <p className="mb-2.5 font-mono text-xs leading-[1.5] tracking-[0.08em] text-accent uppercase">
            (02)
          </p>
          <h2
            id="journey-preview-heading"
            className="max-w-[13ch] text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.028em] text-text"
          >
            Perjalanan yang tercatat
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15px] leading-[1.7] text-text-secondary">
            Kronologi kegiatan belajar, kompetisi, proyek, dan seminar. Detail
            teknisnya ada di write-up.
          </p>
          <Link
            href="/journey"
            className="group mt-6 inline-flex min-h-11 items-center gap-2 font-mono text-[12.5px] leading-[1.4] whitespace-nowrap text-accent transition-colors duration-150 hover:text-accent-hover min-[640px]:min-h-0"
          >
            lihat journey lengkap
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div>
          {items.length === 0 ? (
            <EmptyState
              icon={Compass}
              title="Belum ada milestone"
              description="Kegiatan yang tercatat akan muncul di sini."
            />
          ) : (
            <ul className="border-t border-border">
              {items.map((item, index) => (
                <li
                  key={item.id}
                  data-reveal
                  style={{ "--reveal-i": index } as CSSProperties}
                  className="grid gap-1.5 border-b border-border py-[22px] min-[640px]:grid-cols-[92px_minmax(0,1fr)] min-[640px]:gap-5"
                >
                  <span className="font-mono text-xs leading-[1.8] text-text-muted">
                    {formatMonth(item.startDate)}
                  </span>
                  <div>
                    <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5 text-[18px] leading-[1.4] font-medium tracking-[-0.012em] text-text">
                      {item.title}
                      <Badge status={item.status} />
                    </h3>
                    <p className="mt-1.5 max-w-[56ch] text-[14.5px] leading-[1.65] text-text-secondary">
                      {item.summary}
                    </p>
                    {item.relatedWriteUps?.length ? (
                      <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
                        {item.relatedWriteUps.map((slug) => (
                          <Link
                            key={slug}
                            href={`/write-ups/${slug}`}
                            className="inline-flex min-h-11 items-center gap-1.5 font-mono text-xs leading-[1.6] text-text-muted transition-colors duration-150 hover:text-accent min-[640px]:min-h-0"
                          >
                            <ArrowRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            write-up: {writeUpTitles[slug] ?? slug}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
