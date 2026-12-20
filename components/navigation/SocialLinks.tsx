import { ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";

type SocialLinksProps = {
  variant?: "footer" | "contact";
};

export function SocialLinks({ variant = "footer" }: SocialLinksProps) {
  if (variant === "contact") {
    return (
      <ul className="grid gap-3">
        {site.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors duration-150 hover:text-accent"
            >
              {social.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
            className="mb-2 block text-sm text-text-secondary transition-colors duration-150 hover:text-accent"
          >
            {social.label} ↗
          </a>
        </li>
      ))}
    </ul>
  );
}
