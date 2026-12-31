import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

type SocialLinksProps = {
  variant?: "footer" | "contact";
};

export function SocialLinks({ variant = "footer" }: SocialLinksProps) {
  if (variant === "contact") {
    return (
      <ul className="border-t border-border">
        {site.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-14 items-center justify-between gap-3 border-b border-border text-[15px] font-medium text-text transition-colors duration-150 hover:text-accent"
            >
              <span>{social.label}</span>
              <ArrowUpRight
                className="h-4 w-4 text-text-muted transition-[transform,color] duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul>
      {site.socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center text-sm text-text-secondary transition-colors duration-150 hover:text-accent min-[900px]:mb-2 min-[900px]:block min-[900px]:min-h-0"
          >
            {social.label} ↗
          </a>
        </li>
      ))}
    </ul>
  );
}
