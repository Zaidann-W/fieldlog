"use client";

import { useEffect, useMemo, useState } from "react";
import { FileText, SearchX, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { FilterPills } from "@/components/writeups/FilterPills";
import { SearchInput } from "@/components/writeups/SearchInput";
import { WriteUpCard } from "@/components/writeups/WriteUpCard";
import type { WriteUpMeta } from "@/types/content";

type WriteUpExplorerProps = {
  items: WriteUpMeta[];
};

const ALL_TAGS = "all";

function writeUrl(nextQuery: string, nextTag: string) {
  const params = new URLSearchParams();
  const trimmed = nextQuery.trim();

  if (trimmed) params.set("q", trimmed);
  if (nextTag !== ALL_TAGS) params.set("tag", nextTag);

  const queryString = params.toString();
  const nextUrl = queryString
    ? `${window.location.pathname}?${queryString}`
    : window.location.pathname;
  window.history.replaceState(window.history.state, "", nextUrl);
}

export function WriteUpExplorer({ items }: WriteUpExplorerProps) {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState(ALL_TAGS);

  useEffect(() => {
    function applyUrlSearch() {
      const params = new URLSearchParams(window.location.search);
      const nextQuery = params.get("q") ?? "";
      setInput(nextQuery);
      setQuery(nextQuery);
      setActiveTag(params.get("tag") ?? ALL_TAGS);
    }

    applyUrlSearch();
    window.addEventListener("popstate", applyUrlSearch);
    return () => window.removeEventListener("popstate", applyUrlSearch);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const trimmed = input.trim();
      setQuery(trimmed);
      writeUrl(trimmed, activeTag);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [input, activeTag]);

  const tagOptions = useMemo(() => {
    const tags = Array.from(new Set(items.flatMap((item) => item.tags))).sort();
    return [
      { label: "Semua", value: ALL_TAGS },
      ...tags.map((tag) => ({ label: `#${tag}`, value: tag })),
    ];
  }, [items]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return items.filter((item) => {
      const matchesTag =
        activeTag === ALL_TAGS || item.tags.includes(activeTag);
      const haystack =
        `${item.title} ${item.description} ${item.tags.join(" ")}`.toLowerCase();
      const matchesQuery = !needle || haystack.includes(needle);

      return matchesTag && matchesQuery;
    });
  }, [items, query, activeTag]);

  const hasFilter = query.trim().length > 0 || activeTag !== ALL_TAGS;
  const featured = filtered.find((item) => item.featured);
  const rest = featured
    ? filtered.filter((item) => item.slug !== featured.slug)
    : filtered;

  function reset() {
    setInput("");
    setQuery("");
    setActiveTag(ALL_TAGS);
    writeUrl("", ALL_TAGS);
  }

  function selectTag(tag: string) {
    setActiveTag(tag);
    writeUrl(query, tag);
  }

  if (items.length === 0) {
    return (
      <section
        aria-labelledby="daftar-writeups"
        className="py-10 min-[900px]:py-14"
      >
        <h2 id="daftar-writeups" className="sr-only">
          Daftar write-up
        </h2>
        <EmptyState
          icon={FileText}
          title="Belum ada write-up"
          description="Write-up pertama sedang disiapkan. Kembali lagi nanti."
        />
      </section>
    );
  }

  return (
    <section
      aria-labelledby="daftar-writeups"
      className="py-10 min-[900px]:py-14"
    >
      <h2 id="daftar-writeups" className="sr-only">
        Daftar write-up
      </h2>

      <div className="mb-8 flex flex-col gap-5 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between">
        <div className="flex min-w-0 flex-col gap-3.5">
          <SearchInput
            value={input}
            onChange={setInput}
            onClear={() => {
              setInput("");
              setQuery("");
              writeUrl("", activeTag);
            }}
          />
          <FilterPills
            label="Filter tag"
            options={tagOptions}
            active={activeTag}
            onSelect={selectTag}
          />
        </div>

        <div className="flex shrink-0 items-center gap-4">
          <p
            role="status"
            aria-live="polite"
            className="font-mono text-xs leading-[1.6] text-text-muted"
          >
            {filtered.length === items.length
              ? `${items.length} artikel`
              : `${filtered.length} dari ${items.length} artikel`}
          </p>
          {hasFilter ? (
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-11 items-center gap-1.5 rounded-md border border-border px-2.5 font-mono text-xs leading-none text-text-secondary transition-colors duration-150 hover:border-border-strong hover:text-accent min-[640px]:h-8"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          ) : null}
        </div>
      </div>

      <div key={`${query}|${activeTag}`} className="results-enter">
        {filtered.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="Tidak ada hasil"
            description="Tidak ada artikel untuk filter ini. Coba kata kunci lain atau hapus filter tag."
            action={
              <Button type="button" variant="outline" onClick={reset}>
                Reset filter
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-4 min-[640px]:grid-cols-2 min-[1080px]:grid-cols-3">
            {featured ? (
              <WriteUpCard item={featured} featured headingLevel="h2" />
            ) : null}
            {rest.map((item) => (
              <WriteUpCard key={item.slug} item={item} headingLevel="h2" />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
