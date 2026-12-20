import Image from "next/image";

type AvatarProps = {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: { box: "h-8 w-8", text: "text-[11px]" },
  md: { box: "h-[50px] w-[50px]", text: "text-base" },
  lg: { box: "h-24 w-24", text: "text-[28px]" },
} as const;

function initials(name: string) {
  const words = name
    .replace(/[[\]<>]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function Avatar({ name, src, size = "md", className = "" }: AvatarProps) {
  const { box, text } = sizes[size];

  if (src) {
    const px = size === "lg" ? 96 : size === "md" ? 50 : 32;
    return (
      <Image
        src={src}
        alt={`Avatar ${name}`}
        width={px}
        height={px}
        className={`${box} shrink-0 rounded-full border border-border-strong object-cover ${className}`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`${box} ${text} grid shrink-0 place-items-center rounded-md border border-border-strong bg-surface font-mono font-semibold tracking-[-0.02em] text-accent ${className}`}
    >
      {initials(name)}
    </span>
  );
}
