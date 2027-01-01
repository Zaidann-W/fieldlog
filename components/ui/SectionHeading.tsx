import Link from "next/link";
import { ArrowRight } from "lucide-react";

type SectionHeadingProps = {
  id?: string;
  index?: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
  className?: string;
};

export function SectionHeading({
  id,
  index,
  title,
  description,
  action,
  className = "",
}: SectionHeadingProps) {
  return (
    <div
      data-reveal
      className={`mb-7 flex flex-col items-start gap-4 min-[900px]:mb-10 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between min-[900px]:gap-8 ${className}`}
    >
      <div>
        {index ? (
          <p className="mb-2.5 font-mono text-xs leading-[1.5] tracking-[0.08em] text-accent uppercase">
            {index}
          </p>
        ) : null}
        <h2
          id={id}
          className="text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.15] font-semibold tracking-[-0.028em] text-text"
        >
          {title}
          <span className="heading-line" aria-hidden="true" />
        </h2>
      </div>
      {description || action ? (
        <div className="flex flex-col items-start gap-2.5 min-[900px]:items-end min-[900px]:text-right">
          {description ? (
            <p className="max-w-[42ch] text-[15px] leading-[1.65] text-text-secondary">
              {description}
            </p>
          ) : null}
          {action ? (
            <Link
              href={action.href}
              className="group inline-flex min-h-11 items-center gap-2 font-mono text-[12.5px] leading-[1.4] text-text-muted whitespace-nowrap transition-colors duration-150 hover:text-accent min-[900px]:min-h-0"
            >
              {action.label}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
