"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { TocItem } from "@/types/content";

type TableOfContentsProps = {
  headings: TocItem[];
  variant?: "desktop" | "mobile";
};

export function TableOfContents({
  headings,
  variant = "desktop",
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "");
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }

        const firstVisible = headings.find((heading) =>
          visible.has(heading.id),
        );
        if (firstVisible) setActiveId(firstVisible.id);
      },
      { rootMargin: "-90px 0px -70% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  const list = (
    <ul className="border-l border-border">
      {headings.map((heading) => {
        const active = heading.id === activeId;

        return (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              aria-current={active ? "location" : undefined}
              onClick={() => {
                if (variant === "mobile" && detailsRef.current) {
                  detailsRef.current.open = false;
                }
              }}
              className={`-ml-px block border-l py-1.5 pr-2 text-[13px] leading-[1.55] transition-colors duration-150 ${
                heading.level === 3
                  ? "pl-6 text-[12.5px]"
                  : "pl-3.5"
              } ${
                active
                  ? "border-accent text-accent"
                  : "border-transparent text-text-muted hover:text-text"
              }`}
            >
              {heading.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  if (variant === "mobile") {
    return (
      <details
        ref={detailsRef}
        className="group mb-8 rounded-lg border border-border bg-surface lg:hidden"
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-mono text-xs leading-none tracking-[0.06em] text-text-secondary uppercase [&::-webkit-details-marker]:hidden">
          Daftar isi
          <ChevronDown
            className="h-4 w-4 transition-transform duration-150 group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <nav
          aria-label="Daftar isi artikel"
          className="border-t border-border px-4 py-3"
        >
          {list}
        </nav>
      </details>
    );
  }

  return (
    <nav aria-label="Daftar isi artikel" className="sticky top-24">
      <p className="mb-3 font-mono text-[10.5px] leading-[1.5] font-medium tracking-[0.08em] text-text-muted uppercase">
        Indeks
      </p>
      {list}
    </nav>
  );
}
