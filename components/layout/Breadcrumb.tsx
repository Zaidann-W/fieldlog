import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="border-b border-border py-4">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs leading-[1.6] text-text-muted">
        {items.map((item, index) => (
          <li
            key={`${item.label}-${index}`}
            className="flex min-w-0 items-center gap-2"
          >
            {index > 0 ? (
              <span aria-hidden="true" className="text-border-strong">
                /
              </span>
            ) : null}
            {item.href ? (
              <Link
                href={item.href}
                className="text-text-secondary transition-colors duration-150 hover:text-accent"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="truncate text-text-muted">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
