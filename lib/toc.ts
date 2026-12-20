import GithubSlugger from "github-slugger";
import type { TocItem } from "@/types/content";

function headingText(raw: string) {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[*_~]/g, "")
    .replace(/\\([\\`*_{}[\]()#+\-.!])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function extractToc(source: string): TocItem[] {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let fence: { char: string; length: number } | null = null;

  for (const line of source.split(/\r?\n/)) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})(.*)$/);

    if (fenceMatch) {
      const marker = fenceMatch[1];

      if (!fence) {
        fence = { char: marker[0], length: marker.length };
      } else if (marker[0] === fence.char && marker.length >= fence.length) {
        fence = null;
      }

      continue;
    }

    if (fence) continue;

    const heading = line.match(/^(#{2,3})[ \t]+(.+?)[ \t]*#*[ \t]*$/);
    if (!heading) continue;

    const text = headingText(heading[2]);
    if (!text) continue;

    items.push({
      id: slugger.slug(text),
      text,
      level: heading[1].length as 2 | 3,
    });
  }

  return items;
}
