import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WriteUpMeta } from "@/types/content";

type LatestBarProps = {
  item?: WriteUpMeta;
};

export function LatestBar({ item }: LatestBarProps) {
  if (!item) return null;

  return (
    <Link
      href={`/write-ups/${item.slug}`}
      className="home-latest group flex items-center gap-4 border-t border-b border-border py-[15px] text-sm text-text-secondary transition-colors duration-150"
    >
      <span className="hidden flex-none font-mono text-[11px] leading-none font-medium tracking-[0.08em] text-accent uppercase min-[640px]:inline">
        Terbaru
      </span>
      <span className="min-w-0 flex-1 truncate font-medium text-text transition-colors duration-150 group-hover:text-accent">
        {item.title}
      </span>
      <ArrowRight
        className="h-4 w-4 flex-none text-text-muted transition-[color,transform] duration-200 ease-out group-hover:translate-x-1 group-hover:text-accent"
        aria-hidden="true"
      />
    </Link>
  );
}
