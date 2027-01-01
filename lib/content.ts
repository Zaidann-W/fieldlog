import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { certificates } from "@/content/data/certificates";
import { journey } from "@/content/data/journey";
import { tools } from "@/content/data/tools";
import {
  assertWriteUpBody,
  ContentValidationError,
  writeUpFrontmatterSchema,
} from "@/lib/validate";
import type {
  Certificate,
  JourneyEntry,
  Tool,
  WriteUp,
  WriteUpMeta,
} from "@/types/content";

const writeUpsDirectory = path.join(process.cwd(), "content", "write-ups");
const wordsPerMinute = 200;

function readingTime(body: string) {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

function toMeta(writeUp: WriteUp): WriteUpMeta {
  const meta: WriteUpMeta = { ...writeUp };
  delete (meta as Partial<WriteUp>).content;
  return meta;
}

function sortByDateDesc<T extends { date?: string; startDate?: string; issueDate?: string }>(
  items: T[],
) {
  return [...items].sort((a, b) => {
    const left = a.date ?? a.startDate ?? a.issueDate ?? "";
    const right = b.date ?? b.startDate ?? b.issueDate ?? "";
    return right.localeCompare(left);
  });
}

const readAllWriteUps = cache((): WriteUp[] => {
  if (!fs.existsSync(writeUpsDirectory)) return [];

  const files = fs
    .readdirSync(writeUpsDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .sort();

  const writeUps = files.map((file) => {
    const filePath = path.join(writeUpsDirectory, file);
    const relativePath = `content/write-ups/${file}`;
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const parsed = writeUpFrontmatterSchema.safeParse(data);

    if (!parsed.success) {
      throw new ContentValidationError(relativePath, parsed.error.issues);
    }

    assertWriteUpBody(relativePath, content);

    const slug = file.replace(/\.mdx$/, "");

    return {
      ...parsed.data,
      slug,
      readingTime: readingTime(content),
      content,
    } satisfies WriteUp;
  });

  const featured = writeUps.filter((writeUp) => writeUp.featured);

  if (featured.length > 1) {
    throw new Error(
      `${featured[1].slug}: featured hanya boleh satu artikel, ditemukan ${featured.length}`,
    );
  }

  return writeUps;
});

function published(writeUp: WriteUp) {
  return process.env.NODE_ENV === "production" ? !writeUp.draft : true;
}

export function getAllWriteUps(): WriteUp[] {
  return readAllWriteUps();
}

export function getWriteUps(): WriteUpMeta[] {
  return sortByDateDesc(readAllWriteUps().filter(published).map(toMeta));
}

export function getFeaturedWriteUps(limit: number): WriteUpMeta[] {
  return getWriteUps()
    .filter((writeUp) => writeUp.featured)
    .slice(0, Math.max(0, limit));
}

export function getWriteUpBySlug(slug: string): WriteUp | null {
  const writeUp = readAllWriteUps().find((item) => item.slug === slug);

  if (!writeUp || !published(writeUp)) return null;

  return writeUp;
}

export function getRelatedWriteUps(
  slug: string,
  tags: string[],
  limit: number,
): WriteUpMeta[] {
  const tagSet = new Set(tags);

  return getWriteUps()
    .filter((writeUp) => writeUp.slug !== slug)
    .map((writeUp) => ({
      writeUp,
      score: writeUp.tags.filter((tag) => tagSet.has(tag)).length,
    }))
    .filter((item) => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.writeUp.date.localeCompare(a.writeUp.date) ||
        a.writeUp.slug.localeCompare(b.writeUp.slug),
    )
    .slice(0, Math.max(0, limit))
    .map((item) => item.writeUp);
}

function validateJourneyReferences(entries: JourneyEntry[]) {
  const available = new Set(
    readAllWriteUps()
      .filter((writeUp) => !writeUp.draft)
      .map((writeUp) => writeUp.slug),
  );

  for (const entry of entries) {
    for (const slug of entry.relatedWriteUps ?? []) {
      if (!available.has(slug)) {
        throw new Error(
          `content/data/journey.ts: ${entry.id}.relatedWriteUps "${slug}" tidak ada atau masih draft`,
        );
      }
    }
  }
}

export function getJourney(): JourneyEntry[] {
  validateJourneyReferences(journey);
  return sortByDateDesc(journey);
}

export function getCertificates(): Certificate[] {
  return sortByDateDesc(certificates);
}

export function getTools(): Tool[] {
  return [...tools];
}

export function getTool(id: string): Tool | null {
  return tools.find((tool) => tool.id === id) ?? null;
}
