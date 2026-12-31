"use client";

export type FilterPillOption = {
  label: string;
  value: string;
};

type FilterPillsProps = {
  options: FilterPillOption[];
  active: string;
  onSelect: (value: string) => void;
  label: string;
  className?: string;
};

export function FilterPills({
  options,
  active,
  onSelect,
  label,
  className = "",
}: FilterPillsProps) {
  return (
    <nav aria-label={label} className={className}>
      <ul className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] min-[640px]:flex-wrap min-[640px]:overflow-visible min-[640px]:pb-0 [&::-webkit-scrollbar]:hidden">
        {options.map((option) => {
          const isActive = option.value === active;

          return (
            <li key={option.value} className="shrink-0">
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelect(option.value)}
                className={`inline-flex h-11 items-center rounded-full border px-3.5 font-mono text-xs leading-none transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.97] min-[640px]:h-8 ${
                  isActive
                    ? "border-accent-dim bg-accent-soft text-accent"
                    : "border-border text-text-secondary hover:border-border-strong hover:text-text"
                }`}
              >
                {option.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
