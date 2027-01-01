import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Wrench } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Tool } from "@/types/content";

type ToolsPreviewProps = {
  items: Tool[];
  total: number;
};

export function ToolsPreview({ items, total }: ToolsPreviewProps) {
  return (
    <section
      aria-labelledby="tools-preview-heading"
      className="border-t border-border py-16 min-[900px]:py-[88px]"
    >
      <SectionHeading
        id="tools-preview-heading"
        index="(04)"
        title="Tools siap pakai"
        description="Artefak CLI dan web untuk triage CTF. Bisa langsung diunduh atau dicoba."
        action={
          total > 0
            ? { label: `semua tool (${total})`, href: "/tools" }
            : undefined
        }
      />

      {items.length === 0 ? (
        <EmptyState
          icon={Wrench}
          title="Tool sedang disiapkan"
          description="Tool CTF yang sudah dirilis akan muncul di sini."
        />
      ) : (
        <ul className="border-t border-border">
          {items.map((tool, index) => (
            <li
              key={tool.id}
              data-reveal
              style={{ "--reveal-i": index } as CSSProperties}
              className="group grid gap-2 border-b border-border py-[22px] transition-colors duration-200 hover:bg-[linear-gradient(90deg,transparent,var(--color-accent-soft)_10%,transparent_88%)] min-[640px]:grid-cols-[84px_minmax(0,1fr)_auto] min-[640px]:gap-5"
            >
              <span className="font-mono text-xs leading-[1.8] text-accent">
                {tool.form === "cli" ? "CLI" : "WEB"}
              </span>
              <div className="min-w-0">
                <h3 className="text-[18px] leading-[1.4] font-medium tracking-[-0.012em] text-text transition-colors duration-150 group-hover:text-accent">
                  <Link href={`/tools/${tool.id}`} className="inline-block">
                    {tool.name}
                  </Link>
                </h3>
                <p className="mt-1.5 max-w-[62ch] text-[14.5px] leading-[1.65] text-text-secondary">
                  {tool.summary}
                </p>
                <p className="mt-2 font-mono text-xs leading-[1.6] text-text-muted">
                  {tool.tags.slice(0, 3).map((tag) => `#${tag}`).join("  ")}
                </p>
              </div>
              <div className="justify-self-start min-[640px]:self-center min-[640px]:justify-self-end">
                <a
                  href={tool.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Repo GitHub ${tool.name}`}
                  className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-[12.5px] leading-[1.6] font-medium text-text-secondary transition-colors duration-150 hover:text-accent min-[640px]:min-h-0"
                >
                  GitHub
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
