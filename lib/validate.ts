import { z } from "zod";

const kebabCase = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isoDate = /^\d{4}-\d{2}-\d{2}$/;
const isoMonth = /^\d{4}-(0[1-9]|1[0-2])$/;

const todayIso = () => new Date().toISOString().slice(0, 10);
const currentMonth = () => new Date().toISOString().slice(0, 7);

function isValidDate(value: string) {
  if (!isoDate.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

const slug = z
  .string()
  .min(1, "wajib diisi")
  .regex(kebabCase, "harus kebab-case lowercase");

const tags = z
  .array(slug)
  .min(1, "minimal 1 tag")
  .max(5, "maksimal 5 tag")
  .refine((items) => new Set(items).size === items.length, "tag tidak boleh duplikat");

const skills = z
  .array(slug)
  .min(1, "minimal 1 skill")
  .max(5, "maksimal 5 skill")
  .refine((items) => new Set(items).size === items.length, "skill tidak boleh duplikat");

const httpsUrl = z.string().refine((value) => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}, "harus URL https:// yang valid");

const date = z
  .string()
  .regex(isoDate, "format harus YYYY-MM-DD")
  .refine(isValidDate, "tanggal tidak valid")
  .refine((value) => value <= todayIso(), "tanggal tidak boleh di masa depan");

const month = z
  .string()
  .regex(isoMonth, "format harus YYYY-MM")
  .refine((value) => value <= currentMonth(), "bulan tidak boleh di masa depan");

export const writeUpFrontmatterSchema = z
  .object({
    title: z
      .string()
      .min(8, "minimal 8 karakter")
      .max(100, "maksimal 100 karakter"),
    description: z
      .string()
      .min(40, "minimal 40 karakter")
      .max(200, "maksimal 200 karakter"),
    date,
    updated: z
      .string()
      .regex(isoDate, "format harus YYYY-MM-DD")
      .refine(isValidDate, "tanggal tidak valid")
      .optional(),
    tags,
    category: z.enum(["lab", "ctf", "tutorial", "notes"]),
    draft: z.boolean(),
    featured: z.boolean(),
    repo: httpsUrl.optional(),
    source: httpsUrl.optional(),
  })
  .superRefine((value, ctx) => {
    if (value.updated && value.updated < value.date) {
      ctx.addIssue({
        code: "custom",
        path: ["updated"],
        message: "updated tidak boleh sebelum date",
      });
    }
  });

export const journeyEntrySchema = z
  .object({
    id: slug,
    title: z
      .string()
      .min(3, "minimal 3 karakter")
      .max(100, "maksimal 100 karakter"),
    category: z.enum(["course", "lab", "ctf", "competition", "project", "seminar"]),
    status: z.enum(["completed", "in-progress"]),
    startDate: month,
    endDate: month.optional(),
    provider: z.string().min(1).max(80).optional(),
    summary: z
      .string()
      .min(20, "minimal 20 karakter")
      .max(240, "maksimal 240 karakter"),
    skills,
    relatedWriteUps: z.array(slug).optional(),
    link: httpsUrl.optional(),
  })
  .strict()
  .superRefine((value, ctx) => {
    if (value.status === "completed" && !value.endDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "endDate wajib untuk status completed",
      });
    }

    if (value.endDate && value.endDate < value.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "endDate tidak boleh sebelum startDate",
      });
    }
  });

const imagePath = z
  .string()
  .regex(/^\/.+\.(webp|png|jpe?g)$/i, "path gambar tidak valid");

const documentation = z
  .array(
    z
      .object({
        src: imagePath,
        caption: z.string().min(3, "minimal 3 karakter").max(160, "maksimal 160 karakter"),
      })
      .strict(),
  )
  .min(1, "minimal 1 dokumentasi")
  .max(8, "maksimal 8 dokumentasi");

export const certificateSchema = z
  .object({
    id: slug,
    title: z
      .string()
      .min(3, "minimal 3 karakter")
      .max(120, "maksimal 120 karakter"),
    issuer: z
      .string()
      .min(2, "minimal 2 karakter")
      .max(80, "maksimal 80 karakter"),
    issueDate: month,
    credentialId: z.string().min(1).max(80).optional(),
    verifyUrl: httpsUrl.optional(),
    skills,
    thumbnail: imagePath.optional(),
    thumbnailBack: imagePath.optional(),
    documentation: documentation.optional(),
  })
  .strict();

export const toolSchema = z
  .object({
    id: slug,
    name: z.string().min(2, "minimal 2 karakter").max(60, "maksimal 60 karakter"),
    category: z.enum(["reverse", "binary", "forensic", "web"]),
    form: z.enum(["cli", "web"]),
    stack: z.string().min(2, "minimal 2 karakter").max(30, "maksimal 30 karakter"),
    status: z.enum(["active", "experimental"]),
    summary: z
      .string()
      .min(20, "minimal 20 karakter")
      .max(220, "maksimal 220 karakter"),
    tags,
    github: httpsUrl,
    download: httpsUrl.optional(),
    downloadLabel: z.string().min(2).max(30).optional(),
    demo: httpsUrl.optional(),
    usage: z
      .array(
        z
          .object({
            prompt: z.string().min(1).max(4).optional(),
            text: z.string().min(1, "command tidak boleh kosong").max(110, "maksimal 110 karakter"),
            tone: z.enum(["default", "muted", "accent", "warning", "danger"]).optional(),
          })
          .strict(),
      )
      .min(2, "minimal 2 baris contoh")
      .max(4, "maksimal 4 baris contoh"),
    usageNote: z.string().min(3).max(160).optional(),
    problem: z.string().min(20, "minimal 20 karakter").max(360, "maksimal 360 karakter").optional(),
    howItWorks: z
      .array(z.string().min(10, "minimal 10 karakter").max(180, "maksimal 180 karakter"))
      .min(2, "minimal 2 poin")
      .max(5, "maksimal 5 poin")
      .optional(),
    exampleOutput: z
      .string()
      .min(10, "minimal 10 karakter")
      .max(900, "maksimal 900 karakter")
      .optional(),
    limitations: z
      .array(z.string().min(10, "minimal 10 karakter").max(180, "maksimal 180 karakter"))
      .min(1, "minimal 1 batasan")
      .max(4, "maksimal 4 batasan")
      .optional(),
  })
  .strict();

export const journeyCollectionSchema = z.array(journeyEntrySchema);
export const certificateCollectionSchema = z.array(certificateSchema);
export const toolCollectionSchema = z.array(toolSchema);

type ValidationIssue = {
  path: PropertyKey[];
  message: string;
};

function formatIssues(file: string, issues: ValidationIssue[]) {
  return issues
    .map((issue) => {
      const field = issue.path.length > 0 ? issue.path.map(String).join(".") : "(root)";
      return `${file}: ${field} ${issue.message}`;
    })
    .join("\n");
}

export class ContentValidationError extends Error {
  constructor(file: string, issues: ValidationIssue[]) {
    super(formatIssues(file, issues));
    this.name = "ContentValidationError";
  }
}

export function parseCollection<T>(
  file: string,
  schema: z.ZodType<T>,
  data: unknown,
): T {
  const result = schema.safeParse(data);

  if (!result.success) {
    throw new ContentValidationError(file, result.error.issues);
  }

  return result.data;
}

export function assertWriteUpBody(file: string, body: string) {
  const lines = body.split(/\r?\n/);
  let fence: { char: string; length: number } | null = null;
  let hasHeading = false;

  lines.forEach((line, index) => {
    const lineNumber = index + 1;
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})(.*)$/);

    if (fenceMatch) {
      const marker = fenceMatch[1];

      if (!fence) {
        const language = fenceMatch[2].trim().split(/\s+/)[0];
        if (!language) {
          throw new Error(
            `${file}:${lineNumber}: blok kode wajib memakai bahasa (mis. \`\`\`bash)`,
          );
        }
        fence = { char: marker[0], length: marker.length };
      } else if (marker[0] === fence.char && marker.length >= fence.length) {
        fence = null;
      }

      return;
    }

    if (fence) return;

    if (/^#\s+/.test(line)) {
      throw new Error(
        `${file}:${lineNumber}: jangan memakai heading # di body; judul dari frontmatter`,
      );
    }

    if (/^##\s+/.test(line)) {
      hasHeading = true;
    }

    if (/^(import|export)\s/.test(line)) {
      throw new Error(
        `${file}:${lineNumber}: import/export tidak diizinkan di MDX v1`,
      );
    }
  });

  if (!hasHeading) {
    throw new Error(`${file}: body wajib punya minimal satu heading ##`);
  }
}
