import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Tag } from "@/components/ui/Tag";
import { TerminalBlock } from "@/components/ui/TerminalBlock";
import type { Tool } from "@/types/content";

type ToolCardProps = {
  tool: Tool;
  revealIndex?: number;
};

export function ToolCard({ tool, revealIndex = 0 }: ToolCardProps) {
  const links = [
    { href: tool.github, label: "GitHub", ariaLabel: `Repo GitHub ${tool.name}` },
    ...(tool.download
      ? [
          {
            href: tool.download,
            label: tool.downloadLabel ?? "Download",
            ariaLabel: `${tool.downloadLabel ?? "Download"} ${tool.name}`,
          },
        ]
      : []),
    ...(tool.demo
      ? [
          {
            href: tool.demo,
            label: "Live Demo",
            ariaLabel: `Live demo ${tool.name}`,
          },
        ]
      : []),
  ];

  return (
    <article
      data-reveal
      style={{ "--reveal-i": revealIndex } as CSSProperties}
      className="flex h-full flex-col rounded-lg border border-border bg-surface p-5 transition-colors duration-200 hover:border-accent-dim min-[640px]:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[11px] leading-[1.5] tracking-[0.06em] uppercase">
        <span className="text-text-muted">
          <span className="text-accent">
            {tool.form === "cli" ? "CLI" : "Web App"}
          </span>
          {" / "}
          {tool.stack}
        </span>
        <span className="inline-flex items-baseline gap-1 text-[10.5px]">
          <span aria-hidden="true" className="text-text-muted">
            [
          </span>
          <span
            className={
              tool.status === "active" ? "text-accent" : "text-warning"
            }
          >
            {tool.status}
          </span>
          <span aria-hidden="true" className="text-text-muted">
            ]
          </span>
        </span>
      </div>

      <h2 className="mt-3 text-[1.35rem] leading-[1.2] font-semibold tracking-[-0.02em] text-text">
        <Link
          href={`/tools/${tool.id}`}
          className="transition-colors duration-150 hover:text-accent"
        >
          {tool.name}
        </Link>
      </h2>
      <p className="mt-2.5 text-[14.5px] leading-[1.65] text-text-secondary">
        {tool.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
        {tool.tags.map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>

      <div className="mt-5">
        <TerminalBlock title="cara pakai singkat" lines={tool.usage} />
        {tool.usageNote ? (
          <p className="mt-2.5 text-xs leading-[1.6] text-text-muted">
            {tool.usageNote}
          </p>
        ) : null}
      </div>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-border pt-3">
          <Link
            href={`/tools/${tool.id}`}
            aria-label={`Detail ${tool.name}`}
            className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-xs leading-none text-accent transition-colors duration-150 hover:text-accent-hover"
          >
            Detail
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.ariaLabel}
              className="group inline-flex min-h-11 items-center gap-1.5 font-mono text-xs leading-none text-text-secondary transition-colors duration-150 hover:text-accent"
            >
              {link.label}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
