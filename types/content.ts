export type WriteUpCategory = "lab" | "ctf" | "tutorial" | "notes";

export type WriteUpFrontmatter = {
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  category: WriteUpCategory;
  draft: boolean;
  featured: boolean;
  repo?: string;
  source?: string;
};

export type WriteUpMeta = WriteUpFrontmatter & {
  slug: string;
  readingTime: number;
};

export type WriteUp = WriteUpMeta & {
  content: string;
};

export type JourneyCategory =
  | "course"
  | "lab"
  | "ctf"
  | "competition"
  | "project"
  | "seminar";
export type JourneyStatus = "completed" | "in-progress";

export type JourneyEntry = {
  id: string;
  title: string;
  category: JourneyCategory;
  status: JourneyStatus;
  startDate: string;
  endDate?: string;
  provider?: string;
  summary: string;
  skills: string[];
  relatedWriteUps?: string[];
  link?: string;
};

export type CertificateDocumentation = {
  src: string;
  caption: string;
};

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  verifyUrl?: string;
  skills: string[];
  thumbnail?: string;
  thumbnailBack?: string;
  documentation?: CertificateDocumentation[];
};

export type ToolCategory = "reverse" | "binary" | "forensic" | "web";
export type ToolForm = "cli" | "web";
export type ToolStatus = "active" | "experimental";

export type ToolUsageLine = {
  prompt?: string;
  text: string;
  tone?: "default" | "muted" | "accent" | "warning" | "danger";
};

export type Tool = {
  id: string;
  name: string;
  category: ToolCategory;
  form: ToolForm;
  stack: string;
  status: ToolStatus;
  summary: string;
  tags: string[];
  github: string;
  download?: string;
  downloadLabel?: string;
  demo?: string;
  usage: ToolUsageLine[];
  usageNote?: string;
  problem?: string;
  howItWorks?: string[];
  exampleOutput?: string;
  limitations?: string[];
};

export type TocItem = {
  id: string;
  text: string;
  level: 2 | 3;
};
