"use client";

import { Search, X } from "lucide-react";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
};

export function SearchInput({ value, onChange, onClear }: SearchInputProps) {
  return (
    <div className="relative w-full max-w-[360px]">
      <label htmlFor="writeups-search" className="sr-only">
        Cari write-up
      </label>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-muted"
      />
      <input
        id="writeups-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Cari judul, ringkasan, atau tag..."
        autoComplete="off"
        spellCheck={false}
        className="h-11 w-full rounded-md border border-border bg-surface pr-12 pl-10 text-base leading-none text-text transition-colors duration-150 placeholder:text-text-muted hover:border-border-strong focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none min-[640px]:text-sm [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value ? (
        <button
          type="button"
          onClick={onClear}
          aria-label="Hapus pencarian"
          className="absolute top-1/2 right-0 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md text-text-muted transition-colors duration-150 hover:bg-accent-soft hover:text-accent"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
