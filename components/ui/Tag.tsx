import Link from "next/link";

type TagProps = {
  label: string;
  href?: string;
};

export function Tag({ label, href }: TagProps) {
  const text = label.startsWith("#") ? label : `#${label}`;
  const className =
    "inline-flex items-center font-mono text-xs leading-[1.6] text-text-muted transition-colors duration-150";

  if (href) {
    return (
      <Link href={href} className={`${className} hover:text-accent`}>
        {text}
      </Link>
    );
  }

  return <span className={className}>{text}</span>;
}
