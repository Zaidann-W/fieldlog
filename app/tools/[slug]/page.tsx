import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { ContactCTA } from "@/components/ui/ContactCTA";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { TerminalBlock } from "@/components/ui/TerminalBlock";
import { getTool, getTools } from "@/lib/content";
import { serializeJsonLd } from "@/lib/utils";
import { site } from "@/lib/site";
import type { Tool, ToolCategory } from "@/types/content";

type ToolPageProps = {
  params: Promise<{ slug: string }>;
};

const categoryLabels: Record<ToolCategory, string> = {
  reverse: "Reverse",
  binary: "Binary / Pwn",
  forensic: "Forensic",
  web: "Web",
};

export function generateStaticParams() {
  return getTools().map((tool) => ({ slug: tool.id }));
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);

  if (!tool) {
    return { title: "Tool tidak ditemukan" };
  }

  return {
    title: tool.name,
    description: tool.summary,
    alternates: { canonical: `/tools/${tool.id}` },
    openGraph: {
      type: "website",
      title: tool.name,
      description: tool.summary,
      url: `/tools/${tool.id}`,
      siteName: site.name,
      locale: "id_ID",
    },
  };
}

function relatedTools(tool: Tool) {
  const all = getTools().filter((item) => item.id !== tool.id);
  const sameCategory = all.filter((item) => item.category === tool.category);
  const others = all.filter((item) => item.category !== tool.category);
  return [...sameCategory, ...others].slice(0, 2);
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getTool(slug);

  if (!tool) notFound();

  const related = relatedTools(tool);
  const primaryLink = tool.demo
    ? { href: tool.demo, label: "Live Demo" }
    : { href: tool.github, label: "GitHub" };
  const secondaryLinks = [
    tool.demo ? { href: tool.github, label: "GitHub" } : null,
    tool.download
      ? { href: tool.download, label: tool.downloadLabel ?? "Download" }
      : null,
  ].filter((item): item is { href: string; label: string } => item !== null);

  const quickLinks = [
    { href: tool.github, label: "Repo GitHub" },
    ...(tool.demo ? [{ href: tool.demo, label: "Live Demo" }] : []),
    ...(tool.download
      ? [{ href: tool.download, label: tool.downloadLabel ?? "Download" }]
      : []),
  ];

  const toolUrl = `${site.url}/tools/${tool.id}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.summary,
    url: toolUrl,
    codeRepository: tool.github,
    applicationCategory: "SecurityApplication",
    author: {
      "@type": "Person",
      name: site.name,
      url: site.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <Container>
        <Breadcrumb
          items={[
            { label: "Tools", href: "/tools" },
            { label: tool.name },
          ]}
        />

        <article className="py-10 min-[900px]:py-14">
          <div className="grid gap-10 min-[1024px]:grid-cols-[minmax(0,1fr)_260px] min-[1024px]:gap-14">
            <div className="min-w-0 max-w-[68ch]">
              <header className="page-enter">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs leading-[1.6] text-text-muted">
                  <span className="tracking-[0.06em] text-accent uppercase">
                    {tool.form === "cli" ? "CLI" : "Web App"}
                  </span>
                  <span aria-hidden="true" className="text-border-strong">
                    /
                  </span>
                  <span className="uppercase">{tool.stack}</span>
                  <span aria-hidden="true" className="text-border-strong">
                    /
                  </span>
                  <span
                    className={
                      tool.status === "active"
                        ? "text-accent uppercase"
                        : "text-warning uppercase"
                    }
                  >
                    [{tool.status}]
                  </span>
                </div>

                <h1 className="mt-4 text-[clamp(2.25rem,4.6vw,3.375rem)] leading-[1.06] font-semibold tracking-[-0.032em] text-text">
                  {tool.name}
                </h1>

                <p className="mt-4 max-w-[60ch] text-base leading-[1.7] text-text-secondary">
                  {tool.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5">
                  {tool.tags.map((tag) => (
                    <Tag key={tag} label={tag} />
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <ButtonLink href={primaryLink.href} external>
                    {primaryLink.label}
                  </ButtonLink>
                  {secondaryLinks.map((link) => (
                    <ButtonLink
                      key={link.href}
                      href={link.href}
                      variant="outline"
                      external
                    >
                      {link.label}
                    </ButtonLink>
                  ))}
                </div>
              </header>

              <section
                aria-labelledby="cara-pakai-heading"
                data-reveal
                className="mt-12 border-t border-border pt-8"
              >
                <h2
                  id="cara-pakai-heading"
                  className="text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.024em] text-text"
                >
                  Cara pakai
                </h2>
                <div className="mt-5">
                  <TerminalBlock
                    title={tool.name}
                    lines={tool.usage}
                  />
                  {tool.usageNote ? (
                    <p className="mt-3 max-w-[62ch] text-[13.5px] leading-[1.65] text-text-muted">
                      {tool.usageNote}
                    </p>
                  ) : null}
                </div>
              </section>

              {tool.problem ? (
                <section
                  aria-labelledby="masalah-heading"
                  data-reveal
                  className="mt-12 border-t border-border pt-8"
                >
                  <h2
                    id="masalah-heading"
                    className="text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.024em] text-text"
                  >
                    Masalah yang dipecahkan
                  </h2>
                  <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.75] text-text-secondary">
                    {tool.problem}
                  </p>
                </section>
              ) : null}

              {tool.howItWorks && tool.howItWorks.length > 0 ? (
                <section
                  aria-labelledby="cara-kerja-heading"
                  data-reveal
                  className="mt-12 border-t border-border pt-8"
                >
                  <h2
                    id="cara-kerja-heading"
                    className="text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.024em] text-text"
                  >
                    Cara kerja
                  </h2>
                  <ol className="mt-5 space-y-3">
                    {tool.howItWorks.map((step, index) => (
                      <li key={step} className="flex gap-4 text-[14.5px] leading-[1.7] text-text-secondary">
                        <span className="w-6 shrink-0 font-mono text-xs leading-[1.7] text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0">{step}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}

              {tool.exampleOutput ? (
                <section
                  aria-labelledby="contoh-output-heading"
                  data-reveal
                  className="mt-12 border-t border-border pt-8"
                >
                  <h2
                    id="contoh-output-heading"
                    className="text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.024em] text-text"
                  >
                    Contoh output
                  </h2>
                  <div className="mt-5 overflow-hidden rounded-lg border border-border bg-code-bg">
                    <div className="border-b border-border bg-surface-2 px-4 py-2.5 font-mono text-[11.5px] leading-[1.5] text-text-muted">
                      output
                    </div>
                    <pre className="overflow-x-auto p-[18px] font-mono text-[13px] leading-[1.75] whitespace-pre text-text-secondary">
                      <code>{tool.exampleOutput}</code>
                    </pre>
                  </div>
                </section>
              ) : null}

              {tool.limitations && tool.limitations.length > 0 ? (
                <section
                  aria-labelledby="batasan-heading"
                  data-reveal
                  className="mt-12 border-t border-border pt-8"
                >
                  <h2
                    id="batasan-heading"
                    className="text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.024em] text-text"
                  >
                    Batasan
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {tool.limitations.map((item) => (
                      <li key={item} className="flex gap-3 text-[14.5px] leading-[1.7] text-text-secondary">
                        <span aria-hidden="true" className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-text-muted" />
                        <span className="min-w-0">{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <section
                aria-labelledby="detail-teknis-heading"
                data-reveal
                className="mt-12 border-t border-border pt-8"
              >
                <h2
                  id="detail-teknis-heading"
                  className="text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.024em] text-text"
                >
                  Detail teknis
                </h2>
                <dl className="mt-5 grid gap-x-8 gap-y-4 border-t border-border pt-5 min-[560px]:grid-cols-2">
                  <div>
                    <dt className="font-mono text-[11px] leading-[1.5] tracking-[0.08em] text-text-muted uppercase">
                      Bentuk
                    </dt>
                    <dd className="mt-1 text-[14.5px] leading-[1.6] text-text">
                      {tool.form === "cli" ? "CLI" : "Web App"}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] leading-[1.5] tracking-[0.08em] text-text-muted uppercase">
                      Stack
                    </dt>
                    <dd className="mt-1 text-[14.5px] leading-[1.6] text-text">
                      {tool.stack}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] leading-[1.5] tracking-[0.08em] text-text-muted uppercase">
                      Kategori
                    </dt>
                    <dd className="mt-1 text-[14.5px] leading-[1.6] text-text">
                      {categoryLabels[tool.category]}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] leading-[1.5] tracking-[0.08em] text-text-muted uppercase">
                      Status
                    </dt>
                    <dd
                      className={`mt-1 text-[14.5px] leading-[1.6] ${
                        tool.status === "active" ? "text-accent" : "text-warning"
                      }`}
                    >
                      {tool.status}
                    </dd>
                  </div>
                </dl>
              </section>

              <footer className="mt-12 border-t border-border pt-6">
                <ButtonLink href="/tools" variant="outline">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Kembali ke Tools
                </ButtonLink>
              </footer>
            </div>

            <aside className="min-[1024px]:sticky min-[1024px]:top-24 min-[1024px]:self-start">
              <div className="rounded-lg border border-border bg-surface p-5">
                <p className="font-mono text-[11px] leading-[1.5] tracking-[0.08em] text-text-muted uppercase">
                  {"// akses cepat"}
                </p>
                <ul className="mt-4 divide-y divide-border border-y border-border">
                  {quickLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${link.label} ${tool.name}`}
                        className="group flex min-h-11 items-center justify-between gap-3 py-2.5 text-[14px] leading-[1.5] text-text-secondary transition-colors duration-150 hover:text-accent"
                      >
                        {link.label}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-[1.6] text-text-muted">
                  Dokumentasi lengkap dan changelog ada di README repo GitHub.
                </p>
              </div>
            </aside>
          </div>
        </article>

        {related.length > 0 ? (
          <section
            aria-labelledby="tool-lain-heading"
            className="border-t border-border py-14 min-[900px]:py-16"
          >
            <SectionHeading
              id="tool-lain-heading"
              index="(next)"
              title="Tool lain"
              action={{ label: `semua tool (${getTools().length})`, href: "/tools" }}
            />
            <ul className="border-t border-border">
              {related.map((item) => (
                <li
                  key={item.id}
                  className="border-b border-border transition-colors duration-200 hover:bg-[linear-gradient(90deg,transparent,var(--color-accent-soft)_10%,transparent_88%)]"
                >
                  <Link
                    href={`/tools/${item.id}`}
                    className="group flex flex-col gap-1 py-5 min-[640px]:flex-row min-[640px]:items-baseline min-[640px]:justify-between min-[640px]:gap-6"
                  >
                    <span className="min-w-0">
                      <span className="text-[17px] leading-[1.4] font-medium tracking-[-0.012em] text-text transition-colors duration-150 group-hover:text-accent">
                        {item.name}
                      </span>
                      <span className="mt-1 block max-w-[68ch] text-[14px] leading-[1.65] text-text-secondary">
                        {item.summary}
                      </span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs leading-[1.6] text-text-muted transition-colors duration-150 group-hover:text-accent">
                      detail
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-[3px]"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Container>

      <ContactCTA
        note="// issue & masukan"
        title="Menemukan bug atau butuh fitur baru?"
        description={`Buka issue di repo GitHub ${tool.name}, atau kirim pesan langsung lewat halaman kontak.`}
        label="Kirim pesan"
      />
    </>
  );
}
