"use client";

import { useRef } from "react";
import Link from "next/link";
import { useSlidingIndicator } from "@/components/ui/useSlidingIndicator";

export type FilterOption = {
  label: string;
  value: string;
};

type FilterBarProps = {
  label: string;
  options: FilterOption[];
  active: string;
  param: string;
  basePath: string;
  params?: Record<string, string | undefined>;
  className?: string;
};

const ALL = "all";

function buildHref(
  basePath: string,
  param: string,
  value: string,
  params: Record<string, string | undefined> = {},
) {
  const merged = {
    ...params,
    [param]: value === ALL ? undefined : value,
  };
  const search = new URLSearchParams();

  for (const [key, item] of Object.entries(merged)) {
    if (item) search.set(key, item);
  }

  const query = search.toString();
  return query ? `${basePath}?${query}` : basePath;
}

export function FilterBar({
  label,
  options,
  active,
  param,
  basePath,
  params,
  className = "",
}: FilterBarProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const indicator = useSlidingIndicator(trackRef, active);

  return (
    <div className={`min-w-0 ${className}`}>
      <p className="mb-2.5 font-mono text-[10.5px] leading-[1.5] font-medium tracking-[0.08em] text-text-muted uppercase">
        {label}
      </p>
      <nav aria-label={`Filter ${label.toLowerCase()}`}>
        <ul
          ref={trackRef}
          className={`tab-track flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] min-[640px]:flex-wrap min-[640px]:overflow-visible min-[640px]:pb-0 [&::-webkit-scrollbar]:hidden ${
            indicator ? "tabs-slide-ready" : ""
          }`}
        >
          {indicator ? (
            <li
              aria-hidden="true"
              role="presentation"
              className="tab-indicator"
              style={indicator}
            />
          ) : null}
          {options.map((option) => {
            const isActive = option.value === active;

            return (
              <li key={option.value} className="shrink-0">
                <Link
                  href={buildHref(basePath, param, option.value, params)}
                  aria-current={isActive ? "page" : undefined}
                  data-tab-active={isActive ? "true" : undefined}
                  className={`inline-flex h-11 items-center rounded-full border px-3.5 font-mono text-xs leading-none transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.97] min-[640px]:h-8 ${
                    isActive
                      ? "border-accent-dim bg-accent-soft text-accent"
                      : "border-border text-text-secondary hover:border-border-strong hover:text-text"
                  }`}
                >
                  {option.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
