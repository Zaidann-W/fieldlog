import type { WriteUpCategory } from "@/types/content";

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const monthFormatter = new Intl.DateTimeFormat("id-ID", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const categoryLabels: Record<WriteUpCategory, string> = {
  lab: "Lab",
  ctf: "CTF",
  tutorial: "Tutorial",
  notes: "Catatan",
};

export function formatDate(isoDate: string) {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00.000Z`));
}

export function formatMonth(isoMonth: string) {
  return monthFormatter.format(new Date(`${isoMonth}-01T00:00:00.000Z`));
}

export function categoryLabel(category: WriteUpCategory) {
  return categoryLabels[category];
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function issuerInitials(issuer: string) {
  const words = issuer
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return "?";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();

  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function isPlaceholderVerifyUrl(url: string) {
  try {
    const hostname = new URL(url).hostname;
    return hostname === "example.com" || hostname.endsWith(".example.com");
  } catch {
    return false;
  }
}
